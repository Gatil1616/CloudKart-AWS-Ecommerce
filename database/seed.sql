
-- =============================================
-- CloudKart AWS E-Commerce Platform
-- Demonstration Product Dataset
-- All prices, ratings and stock are sample data.
-- Run once after schema.sql on a fresh database.
-- =============================================

USE cloudkart_db;

INSERT INTO products (
    sku,
    name,
    brand,
    category,
    description,
    price,
    original_price,
    stock,
    rating,
    review_count,
    image_key
)
VALUES

(
    'CK-AUD-001',
    'Sony WH-CH520 Wireless Headphones',
    'Sony',
    'Audio',
    'Wireless headphones for everyday listening.',
    4490.00, 5990.00, 45, 4.5, 1248,
    'products/sony-headphones.jpg'
),

(
    'CK-WER-002',
    'Samsung Galaxy Watch6',
    'Samsung',
    'Wearables',
    'Smartwatch with fitness and activity tracking.',
    19999.00, 29999.00, 25, 4.6, 856,
    'products/samsung-watch.jpg'
),

(
    'CK-GAM-003',
    'Logitech G502 HERO Gaming Mouse',
    'Logitech',
    'Gaming',
    'Gaming mouse with precision tracking.',
    3995.00, 6495.00, 60, 4.7, 2145,
    'products/logitech-mouse.jpg'
),

(
    'CK-ACC-004',
    'Keychron K2 Mechanical Keyboard',
    'Keychron',
    'Accessories',
    'Compact mechanical keyboard.',
    7499.00, 9999.00, 30, 4.5, 642,
    'products/keychron-keyboard.jpg'
),

(
    'CK-AUD-005',
    'JBL Flip 6 Bluetooth Speaker',
    'JBL',
    'Audio',
    'Portable wireless Bluetooth speaker.',
    9999.00, 11999.00, 35, 4.6, 1832,
    'products/jbl-speaker.jpg'
),

(
    'CK-AUD-006',
    'OnePlus Nord Buds 3',
    'OnePlus',
    'Audio',
    'True wireless earbuds for everyday use.',
    2299.00, 2999.00, 80, 4.4, 1567,
    'products/oneplus-earbuds.jpg'
),

(
    'CK-ACC-007',
    'Xiaomi 20000mAh Power Bank',
    'Xiaomi',
    'Accessories',
    'High-capacity portable power bank.',
    2199.00, 2999.00, 75, 4.3, 987,
    'products/xiaomi-powerbank.jpg'
),

(
    'CK-MOB-008',
    'Apple iPhone 15 128GB',
    'Apple',
    'Smartphones',
    'Smartphone with 128GB storage.',
    59999.00, 69900.00, 20, 4.7, 3256,
    'products/apple-iphone.jpg'
),

(
    'CK-LAP-009',
    'ASUS Vivobook 15',
    'ASUS',
    'Laptops',
    'Laptop for productivity and everyday computing.',
    49990.00, 62990.00, 15, 4.4, 764,
    'products/asus-vivobook.jpg'
),

(
    'CK-STO-010',
    'SanDisk Extreme Portable SSD 1TB',
    'SanDisk',
    'Storage',
    'Portable solid-state drive with 1TB storage.',
    8999.00, 12999.00, 50, 4.6, 1124,
    'products/sandisk-ssd.jpg'
);

-- Verify demonstration data

SELECT COUNT(*) AS total_products
FROM products;

SELECT product_id, name, category, price, stock
FROM products;

