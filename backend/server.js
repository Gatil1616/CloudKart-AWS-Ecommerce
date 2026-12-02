
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");

const {
    S3Client,
    ListObjectsV2Command
} = require("@aws-sdk/client-s3");

const app = express();

app.use(cors());
app.use(express.json());

// AWS S3 configuration
const s3 = new S3Client({
    region: "ap-southeast-2"
});

const BUCKET_NAME = "gatil-project-storage-2026";

// MySQL connection pool
const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// Message API
app.get("/api/message", (req, res) => {
    res.json({
        message: "Hello from my Node.js Backend!"
    });
});

// Database connection test API
app.get("/api/db-test", async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT DATABASE() AS db"
        );

        res.json({
            message: "MySQL connected successfully!",
            database: rows[0].db
        });

    } catch (error) {
        console.error("Database Error:", error.message);

        res.status(500).json({
            message: "Database connection failed"
        });
    }
});

// S3 connection test API
app.get("/api/s3-test", async (req, res) => {
    try {
        const result = await s3.send(
            new ListObjectsV2Command({
                Bucket: BUCKET_NAME
            })
        );

        res.json({
            message: "S3 connected successfully!",
            fileCount: result.KeyCount || 0
        });

    } catch (error) {
        console.error("S3 Error:", error.message);

        res.status(500).json({
            message: "S3 connection failed!"
        });
    }
});

// Start backend server
const PORT = Number(process.env.PORT || 5000);

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Backend running on port ${PORT}`);
});

