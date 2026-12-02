require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");
const { authPlugins } = require("mysql2");
const fs = require("fs");

const {
    S3Client,
    ListObjectsV2Command,
    GetObjectCommand,
    PutObjectCommand
} = require("@aws-sdk/client-s3");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = Number(process.env.PORT || 5001);

// MySQL database connection
const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    authPlugins: {
        caching_sha2_password:
            authPlugins.caching_sha2_password({
                serverPublicKey: fs.readFileSync(
                    __dirname + "/mysql-public-key.pem"
                )
            })
    }
});

// Amazon S3 connection
const s3 = new S3Client({
    region: process.env.AWS_REGION
});

// Health check
app.get("/api/health", (req, res) => {
    res.json({
        application: "CloudKart",
        status: "Running",
        message: "CloudKart backend is working!"
    });
});

// Database connection test
app.get("/api/db-test", async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT DATABASE() AS db"
        );

        res.json({
            message: "Database connected successfully!",
            database: rows[0].db
        });

    } catch (error) {
        console.error("Database Error:", error.message);

        res.status(500).json({
            message: "Database connection failed"
        });
    }
});

// Retrieve all products
app.get("/api/products", async (req, res) => {
    try {
        const [products] = await db.query(`
            SELECT *,
            ROUND(
                (original_price - price)
                / NULLIF(original_price, 0) * 100
            ) AS discount_percentage
            FROM products
            ORDER BY product_id
        `);

        res.json(products);

    } catch (error) {
        console.error("Product Error:", error.message);

        res.status(500).json({
            message: "Unable to retrieve products"
        });
    }
});

// Retrieve categories
app.get("/api/categories", async (req, res) => {
    try {
        const [categories] = await db.query(`
            SELECT DISTINCT category
            FROM products
            ORDER BY category
        `);

        res.json(categories);

    } catch (error) {
        console.error("Category Error:", error.message);

        res.status(500).json({
            message: "Unable to retrieve categories"
        });
    }
});

// S3 connection test
app.get("/api/s3-test", async (req, res) => {
    try {
        await s3.send(
            new ListObjectsV2Command({
                Bucket: process.env.S3_BUCKET,
                MaxKeys: 1
            })
        );

        res.json({
            message: "S3 connected successfully!",
            bucket: process.env.S3_BUCKET
        });

    } catch (error) {
        console.error("S3 Error:", error.message);

        res.status(500).json({
            message: "S3 connection failed"
        });
    }
});
// Retrieve product image from Amazon S3
app.get("/api/products/:id/image", async (req, res) => {
    try {
        const productId = Number(req.params.id);

        if (!Number.isSafeInteger(productId) || productId < 1) {
            return res.status(400).json({
                message: "Invalid product ID"
            });
        }

        const [rows] = await db.query(
            "SELECT image_key FROM products WHERE product_id = ?",
            [productId]
        );

        if (
            rows.length === 0 ||
            !rows[0].image_key ||
            !rows[0].image_key.startsWith("products/")
        ) {
            return res.status(404).json({
                message: "Product image not found"
            });
        }

        const result = await s3.send(
            new GetObjectCommand({
                Bucket: process.env.S3_BUCKET,
                Key: rows[0].image_key
            })
        );

        res.setHeader(
            "Content-Type",
            result.ContentType || "image/jpeg"
        );

        res.setHeader(
            "Cache-Control",
            "public, max-age=3600"
        );

        result.Body.on("error", (error) => {
            console.error("Image Stream Error:", error.message);
            res.destroy();
        });

        result.Body.pipe(res);

    } catch (error) {
        console.error("Image Error:", error.message);

        res.status(500).json({
            message: "Unable to retrieve product image"
        });
    }
});
// CloudKart checkout API
app.post("/api/orders", async (req, res) => {

    const { name, email, address, items } = req.body || {};

    // Validate customer details
    if (
        typeof name !== "string" ||
        !name.trim() ||
        name.length > 100 ||
        typeof email !== "string" ||
        !email.includes("@") ||
        email.length > 150 ||
        typeof address !== "string" ||
        !address.trim() ||
        address.length > 500 ||
        !Array.isArray(items) ||
        items.length === 0 ||
        items.length > 10
    ) {
        return res.status(400).json({
            message: "Invalid customer or order details"
        });
    }

    // Validate and combine duplicate products
    const quantities = new Map();

    for (const item of items) {
        if (!item || typeof item !== "object") {
            return res.status(400).json({
                message: "Invalid item"
            });
        }

        const id = Number(item.product_id);
        const qty = Number(item.quantity);

        if (
            !Number.isSafeInteger(id) ||
            id < 1 ||
            !Number.isSafeInteger(qty) ||
            qty < 1 ||
            qty > 10
        ) {
            return res.status(400).json({
                message: "Invalid product or quantity"
            });
        }

        quantities.set(
            id,
            (quantities.get(id) || 0) + qty
        );

        if (quantities.get(id) > 10) {
            return res.status(400).json({
                message: "Maximum 10 units per product"
            });
        }
    }

    let connection;
    let orderId;
    let totalPaise = 0;
    const orderItems = [];

    try {
        connection = await db.getConnection();

        await connection.beginTransaction();

        // Retrieve prices and lock product rows
        const sortedItems = [...quantities.entries()]
            .sort((a, b) => a[0] - b[0]);

        for (const [id, quantity] of sortedItems) {

            const [rows] = await connection.query(
                `SELECT product_id, name, price, stock
                 FROM products
                 WHERE product_id = ?
                 FOR UPDATE`,
                [id]
            );

            if (rows.length === 0) {
                await connection.rollback();

                return res.status(404).json({
                    message: `Product ${id} not found`
                });
            }

            const product = rows[0];

            if (product.stock < quantity) {
                await connection.rollback();

                return res.status(400).json({
                    message: `Insufficient stock for ${product.name}`
                });
            }

            const pricePaise = Math.round(
                Number(product.price) * 100
            );

            totalPaise += pricePaise * quantity;

            orderItems.push({
                product_id: product.product_id,
                name: product.name,
                quantity: quantity,
                price: (pricePaise / 100).toFixed(2)
            });
        }

        // Insert customer details
        const [customer] = await connection.query(
            `INSERT INTO customers
             (name, email, address)
             VALUES (?, ?, ?)`,
            [name, email, address]
        );

        // Create order
        const [order] = await connection.query(
            `INSERT INTO orders
             (customer_id, total_amount, status)
             VALUES (?, ?, ?)`,
            [
                customer.insertId,
                (totalPaise / 100).toFixed(2),
                "Placed"
            ]
        );

        orderId = order.insertId;

        // Insert order items and update stock
        for (const item of orderItems) {

            await connection.query(
                `INSERT INTO order_items
                 (order_id, product_id, quantity, price)
                 VALUES (?, ?, ?, ?)`,
                [
                    orderId,
                    item.product_id,
                    item.quantity,
                    item.price
                ]
            );

            await connection.query(
                `UPDATE products
                 SET stock = stock - ?
                 WHERE product_id = ?`,
                [item.quantity, item.product_id]
            );
        }

        await connection.commit();

    } catch (error) {

        if (connection) {
            await connection.rollback().catch(() => {});
        }

        console.error("Order Error:", error.message);

        return res.status(500).json({
            message: "Unable to place order"
        });

    } finally {

        if (connection) {
            connection.release();
        }
    }

    // Generate order receipt without personal data
    const receipt = {
        application: "CloudKart",
        order_id: orderId,
        items: orderItems,
        total_amount: (totalPaise / 100).toFixed(2),
        currency: "INR",
        status: "Placed",
        payment_method: "Demo Checkout",
        order_date: new Date().toISOString()
    };

    let receiptUploaded = false;

    // Upload receipt to Amazon S3
    try {

        await s3.send(
            new PutObjectCommand({
                Bucket: process.env.S3_BUCKET,
                Key: `orders/order-${orderId}.json`,
                Body: JSON.stringify(receipt, null, 2),
                ContentType: "application/json"
            })
        );

        receiptUploaded = true;

    } catch (error) {

        console.error(
            "Receipt Upload Error:",
            error.message
        );
    }

    // Return successful order response
    res.status(201).json({
        message: "Order placed successfully!",
        order_id: orderId,
        total_amount: receipt.total_amount,
        receipt_uploaded: receiptUploaded
    });
});
// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(
        `CloudKart backend running on port ${PORT}`
    );
});
