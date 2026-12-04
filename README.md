<div align="center">

# 🛒 CloudKart
### AWS Cloud-Native E-Commerce Platform

**Three-Tier Architecture | Full-Stack Development | Serverless Automation**

A cloud-based e-commerce application deployed on Amazon Web Services, integrating cloud infrastructure, relational databases, private object storage and automated order notifications.

![AWS](https://img.shields.io/badge/AWS-Cloud-FF9900?style=for-the-badge&logo=amazonwebservices&logoColor=white)
![React](https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-Database-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Python](https://img.shields.io/badge/Python-Automation-3776AB?style=for-the-badge&logo=python&logoColor=white)

![Status](https://img.shields.io/badge/Deployment-Tested-success?style=flat-square)
![Architecture](https://img.shields.io/badge/Architecture-Three--Tier-blue?style=flat-square)
![Region](https://img.shields.io/badge/AWS%20Region-Sydney-orange?style=flat-square)
![GitHub stars](https://img.shields.io/github/stars/Gatil1616/CloudKart-AWS-Ecommerce?style=flat-square)
![GitHub last commit](https://img.shields.io/github/last-commit/Gatil1616/CloudKart-AWS-Ecommerce?style=flat-square)

[Overview](#-project-overview) •
[Demo](#-project-demonstration) •
[Screenshots](#-project-screenshots) •
[Architecture](#-system-architecture) •
[Features](#-key-features) •
[Tech Stack](#-technology-stack) •
[Deployment](#-deployment-guide)

</div>

---

## 📌 Project Overview

CloudKart is a cloud-native e-commerce demonstration platform developed during my hands-on preparation for the HCLTech Cloud Data Engineer training program.

The project demonstrates the deployment and integration of a complete three-tier application on AWS, combining frontend development, backend APIs, relational database management, private cloud storage and event-driven serverless automation.

The application allows users to browse electronic products, search and filter categories, manage shopping carts and complete simulated orders.

Each successful order is recorded in MySQL and updates product inventory. The backend generates a JSON receipt in Amazon S3, which triggers a formatted email notification through AWS Lambda and Amazon SNS upon successful receipt creation.

### Project Highlights

| Component | Implementation |
|---|---|
| Cloud Infrastructure | 3 dedicated EC2 instances |
| Architecture | Three-tier architecture |
| Database | 4 interconnected relational tables |
| Product Catalogue | 10 demonstration electronics products |
| Cloud Storage | Private Amazon S3 bucket |
| Notifications | 2 Amazon SNS topics |
| Automation | Python-based AWS Lambda function |
| Deployment | Ubuntu, Nginx and systemd |
| AWS Region | Asia Pacific (Sydney) |

### Project Objectives

- Deploy a functional three-tier architecture on AWS.
- Establish restricted communication between application layers.
- Integrate private Amazon S3 storage with EC2 using IAM roles.
- Implement RESTful APIs and relational database operations.
- Automate order confirmation emails using event-driven architecture.
- Apply foundational cloud security and least-privilege access principles.
- Gain practical experience in Linux administration and cloud deployment.

---

## 🎬 Project Demonstration

<div align="center">

### CloudKart — End-to-End AWS E-Commerce Demonstration

[![CloudKart Project Demonstration](screenshots/cloudkart-homepage.png)](demo/CloudKart_AWS_Project_Demo.mp4)

[![Watch Project Demo](https://img.shields.io/badge/Watch-Project_Demonstration-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](demo/CloudKart_AWS_Project_Demo.mp4)

**MP4 | 28 Seconds | High-Resolution Screen Recording**

The demonstration showcases the CloudKart shopping experience, product selection, cart management, simulated checkout and automated order confirmation email.

[View Demonstration Folder](demo/)

</div>

> The application was deployed and manually tested on AWS. EC2 instances may be stopped when not in use to minimize cloud costs.

---

## 📸 Project Screenshots

### CloudKart Application

<div align="center">

<img src="screenshots/cloudkart-homepage.png" width="95%" alt="CloudKart Homepage">

**CloudKart — Responsive Electronics Shopping Platform**

</div>

<br>

<table>
<tr>
<td width="50%" align="center">
<b>Shopping Cart</b>
<br><br>
<img src="screenshots/shopping-cart.png" width="100%" alt="Shopping Cart">
<br>
<sub>Product quantities and calculated order totals</sub>
</td>
<td width="50%" align="center">
<b>Order Confirmation</b>
<br><br>
<img src="screenshots/order-confirmation.png" width="100%" alt="Order Confirmation">
<br>
<sub>Successful simulated checkout</sub>
</td>
</tr>
</table>

### AWS Infrastructure and Deployment

<table>
<tr>
<td width="50%" align="center">
<b>Amazon EC2 Infrastructure</b>
<br><br>
<img src="screenshots/ec2-running-instances.png" width="100%" alt="Running EC2 Instances">
<br>
<sub>Three dedicated EC2 instances</sub>
</td>
<td width="50%" align="center">
<b>Three-Tier Application</b>
<br><br>
<img src="screenshots/Three-tier-application.png" width="100%" alt="Three Tier Application">
<br>
<sub>React and Node.js application integration</sub>
</td>
</tr>
</table>

### Cloud Storage and Serverless Automation

<table>
<tr>
<td width="50%" align="center">
<b>Amazon S3 Order Receipt</b>
<br><br>
<img src="screenshots/s3-order-receipt.png" width="100%" alt="Amazon S3 Order Receipt">
<br>
<sub>Automatically generated JSON order receipt</sub>
</td>
<td width="50%" align="center">
<b>Automated Order Confirmation Email</b>
<br><br>
<img src="screenshots/automated-email.png" width="100%" alt="Automated Order Confirmation Email">
<br>
<sub>AWS Lambda and Amazon SNS automation</sub>
</td>
</tr>
</table>

<div align="center">

[View All Project Screenshots](screenshots/)

</div>

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    U["User / Web Browser"]

    subgraph AWS["AWS Cloud - Sydney Region"]
        subgraph VPC["Amazon VPC"]
            F["EC2 Frontend<br/>React + Nginx<br/>HTTP Port 80"]
            B["EC2 Backend<br/>Node.js + Express<br/>Ports 5000 / 5001"]
            D[("EC2 Database<br/>MySQL<br/>Port 3306")]

            F -->|"Reverse Proxy / REST API"| B
            B -->|"SQL Queries"| D
        end

        IAM["IAM Execution Roles"]
        S3[("Amazon S3<br/>Product Images + Order Receipts")]
        SNS1["Amazon SNS<br/>S3 Event Notifications"]
        L["AWS Lambda<br/>Python Receipt Formatter"]
        SNS2["Amazon SNS<br/>CloudKart Notifications"]
        CW["Amazon CloudWatch<br/>Lambda Execution Logs"]

        B -->|"Upload Receipts"| S3
        S3 -->|"Retrieve Product Images"| B
        IAM -.-> B
        IAM -.-> L
        S3 -->|"ObjectCreated Event"| SNS1
        SNS1 --> L
        L -->|"Read Order Receipt"| S3
        L -->|"Publish Formatted Message"| SNS2
        L -.-> CW
    end

    U -->|"HTTP Request"| F
    SNS1 --> RAW["Raw Event Email"]
    SNS2 --> EMAIL["Formatted Order Confirmation"]

    style F fill:#2563eb,color:#fff
    style B fill:#15803d,color:#fff
    style D fill:#0369a1,color:#fff
    style S3 fill:#15803d,color:#fff
    style L fill:#ea580c,color:#fff
    style SNS1 fill:#9333ea,color:#fff
    style SNS2 fill:#9333ea,color:#fff
    style IAM fill:#be123c,color:#fff
    style CW fill:#be185d,color:#fff
```

### Architecture Layers

| Layer | Technology | Responsibility |
|---|---|---|
| Presentation | React, Vite, Nginx | User interface and reverse proxy |
| Application | Node.js, Express.js | Business logic and REST APIs |
| Database | MySQL | Products, customers, orders and inventory |
| Storage | Amazon S3 | Product images and JSON order receipts |
| Automation | AWS Lambda, Python | Receipt processing and email formatting |
| Messaging | Amazon SNS | Event delivery and email notifications |
| Security | IAM, Security Groups | Resource permissions and network access |
| Monitoring | Amazon CloudWatch | Lambda execution logs |

For additional architecture documentation, see [AWS Architecture](architecture/AWS-Architecture.md).

---

## 🚀 Key Features

### E-Commerce Functionality

- Interactive electronics product catalogue.
- Product search and category filtering.
- Product images retrieved from private S3 storage.
- Product pricing, discount calculations and stock availability.
- Shopping cart with quantity management.
- Simulated checkout and order confirmation.
- Automatic inventory updates.
- Order persistence in MySQL.

### Cloud Engineering

- Three dedicated Amazon EC2 instances.
- Nginx-based reverse proxy.
- Security-group-restricted communication between application layers.
- IAM role-based access to AWS resources.
- Private Amazon S3 bucket integration.
- Event-driven serverless automation.
- Persistent application services using systemd.
- Linux server configuration and administration.

### Data Management

- Relational database schema with four interconnected tables.
- Primary and foreign key relationships.
- Parameterized SQL queries.
- Transaction-based order processing.
- Row-level locking to prevent conflicting inventory updates.
- Server-side order total calculation.
- Structured JSON order receipts.

### Automated Notifications

- S3 object creation event detection.
- SNS-triggered Lambda execution.
- Python-based order receipt processing.
- Formatted plain-text order confirmation emails.
- Automatic delivery to a confirmed SNS email subscription.
- CloudWatch execution logging.

---

## 🛠️ Technology Stack

### Frontend

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

### Backend and Database

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)

### Cloud Infrastructure

![EC2](https://img.shields.io/badge/Amazon%20EC2-FF9900?style=for-the-badge)
![S3](https://img.shields.io/badge/Amazon%20S3-569A31?style=for-the-badge&logo=amazons3&logoColor=white)
![Lambda](https://img.shields.io/badge/AWS%20Lambda-FF9900?style=for-the-badge&logo=awslambda&logoColor=white)
![SNS](https://img.shields.io/badge/Amazon%20SNS-D63384?style=for-the-badge)
![IAM](https://img.shields.io/badge/AWS%20IAM-DD344C?style=for-the-badge)
![VPC](https://img.shields.io/badge/Amazon%20VPC-8C4FFF?style=for-the-badge)
![CloudWatch](https://img.shields.io/badge/CloudWatch-FF4F8B?style=for-the-badge)

### Deployment and Development Tools

![Ubuntu](https://img.shields.io/badge/Ubuntu-E95420?style=for-the-badge&logo=ubuntu&logoColor=white)
![Nginx](https://img.shields.io/badge/Nginx-009639?style=for-the-badge&logo=nginx&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)
![Linux](https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black)

---

## 📋 Project Implementation

The project was developed in three major phases, followed by an additional serverless automation enhancement.

<details>
<summary><b>Phase 1 — AWS Three-Tier Architecture Deployment</b></summary>

<br>

- Launched three dedicated Ubuntu EC2 instances.
- Configured security groups for each application layer.
- Installed MySQL on the database instance.
- Developed and deployed the Node.js backend.
- Built the React frontend.
- Configured Nginx as a reverse proxy.
- Established frontend-to-backend and backend-to-database connectivity.
- Configured persistent backend services using systemd.

**Outcome:** Successfully deployed a functional three-tier application.

</details>

<details>
<summary><b>Phase 2 — Amazon S3 and Email Notification Integration</b></summary>

<br>

- Created a private Amazon S3 bucket.
- Configured IAM policies and an EC2 execution role.
- Integrated the AWS SDK with the Node.js backend.
- Implemented S3 object upload and retrieval operations.
- Created an Amazon SNS topic and email subscription.
- Configured S3 object creation event notifications.

**Outcome:** Successfully integrated cloud storage and automated S3 upload notifications.

</details>

<details>
<summary><b>Phase 3 — CloudKart E-Commerce Application</b></summary>

<br>

- Designed a responsive electronics shopping interface.
- Created a dedicated MySQL e-commerce database.
- Developed product catalogue and shopping cart functionality.
- Implemented transactional order processing.
- Integrated product images with private S3 storage.
- Implemented automatic inventory reduction.
- Generated structured JSON order receipts.
- Deployed CloudKart alongside the original application.

**Outcome:** Successfully deployed a functional e-commerce demonstration platform.

</details>

<details>
<summary><b>Phase 4 — Serverless Order Confirmation Automation</b></summary>

<br>

- Created a dedicated SNS topic for formatted notifications.
- Configured a least-privilege Lambda execution role.
- Developed a Python-based order receipt formatter.
- Connected the original SNS topic to AWS Lambda.
- Implemented automated S3 receipt retrieval.
- Published formatted order confirmations to the new SNS topic.
- Tested the complete checkout-to-email workflow.

**Outcome:** Successfully automated order confirmation emails without manual intervention.

</details>

---

## 🖥️ AWS Infrastructure

### Amazon EC2 Configuration

| Instance | Operating System | Instance Type | Purpose |
|---|---|---|---|
| React Frontend | Ubuntu | t3.micro | React application and Nginx |
| Node Backend | Ubuntu | t3.micro | REST APIs and application logic |
| MySQL Database | Ubuntu | t3.micro | Relational database server |

### Network Security

| Service | Port | Allowed Source |
|---|---|---|
| Frontend HTTP | 80 | Public internet |
| SSH | 22 | Authorized administrator IP |
| Original Backend | 5000 | Frontend security group |
| CloudKart Backend | 5001 | Frontend security group |
| MySQL | 3306 | Backend security group |

Backend and database services are not directly exposed to the public internet through their application ports.

The demonstration uses public HTTP access to the frontend and security-group restrictions between the application layers.

---

## 🗄️ Database Design

The CloudKart application uses a dedicated MySQL database with four relational tables.

```mermaid
erDiagram
    CUSTOMERS ||--o{ ORDERS : places
    ORDERS ||--|{ ORDER_ITEMS : contains
    PRODUCTS ||--o{ ORDER_ITEMS : includes

    CUSTOMERS {
        int customer_id PK
        varchar name
        varchar email
        text address
        timestamp created_at
    }

    PRODUCTS {
        int product_id PK
        varchar sku UK
        varchar name
        varchar brand
        varchar category
        text description
        decimal price
        decimal original_price
        int stock
        decimal rating
        int review_count
        varchar image_key
        timestamp created_at
        timestamp updated_at
    }

    ORDERS {
        int order_id PK
        int customer_id FK
        decimal total_amount
        varchar status
        timestamp order_date
    }

    ORDER_ITEMS {
        int item_id PK
        int order_id FK
        int product_id FK
        int quantity
        decimal price
    }
```

### Database Responsibilities

| Table | Description |
|---|---|
| `products` | Product information, pricing and available inventory |
| `customers` | Demonstration customer information |
| `orders` | Order totals, timestamps and order status |
| `order_items` | Products and quantities associated with each order |

### Inventory Management

The backend uses MySQL transactions and row-level locking during order processing.

```sql
SELECT product_id, name, price, stock
FROM products
WHERE product_id = ?
FOR UPDATE;
```

After validating stock availability, the backend updates inventory:

```sql
UPDATE products
SET stock = stock - ?
WHERE product_id = ?;
```

The order, order items and inventory changes are committed together. Failed database transactions are rolled back.

### Database Files

- [Database Schema](database/schema.sql)
- [Demonstration Product Data](database/seed.sql)

---

## 🔌 REST API Documentation

### Original Full-Stack Application

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/message` | Backend connectivity test |
| GET | `/api/db-test` | MySQL connectivity test |
| GET | `/api/s3-test` | Amazon S3 connectivity test |

### CloudKart Application

| Method | Endpoint | Description |
|---|---|---|
| GET | `/cloudkart/api/health` | Application health check |
| GET | `/cloudkart/api/db-test` | Database connectivity |
| GET | `/cloudkart/api/products` | Retrieve product catalogue |
| GET | `/cloudkart/api/categories` | Retrieve product categories |
| GET | `/cloudkart/api/products/:id/image` | Retrieve product image |
| GET | `/cloudkart/api/s3-test` | S3 connectivity check |
| POST | `/cloudkart/api/orders` | Create a new order |

### Sample Order Request

```json
{
  "name": "Demo Customer",
  "email": "demo@example.com",
  "address": "Demo Address",
  "items": [
    {
      "product_id": 1,
      "quantity": 1
    },
    {
      "product_id": 3,
      "quantity": 2
    }
  ]
}
```

### Illustrative Order Response

```json
{
  "message": "Order placed successfully!",
  "order_id": 2,
  "total_amount": "12480.00",
  "receipt_uploaded": true
}
```

> The checkout endpoint is restricted to authorized IP addresses in the demonstration deployment.

---

## ⚡ Serverless Order Processing

```mermaid
sequenceDiagram
    actor User
    participant React
    participant Node as Node.js
    participant DB as MySQL
    participant S3 as Amazon S3
    participant SNS1 as Original SNS
    participant Lambda as AWS Lambda
    participant SNS2 as CloudKart SNS
    participant Email as Email Inbox

    User->>React: Place demo order
    React->>Node: POST order request
    Node->>DB: Begin transaction
    Node->>DB: Validate stock and calculate total
    Node->>DB: Insert customer and order
    Node->>DB: Insert items and update inventory
    DB-->>Node: Commit transaction
    Node->>S3: Upload JSON order receipt
    Node-->>React: Order confirmation
    S3->>SNS1: ObjectCreated notification
    SNS1->>Email: Raw event notification
    SNS1->>Lambda: Invoke function
    Lambda->>S3: Retrieve order receipt
    S3-->>Lambda: JSON order data
    Lambda->>Lambda: Format order confirmation
    Lambda->>SNS2: Publish formatted message
    SNS2->>Email: Order confirmation email
```

### Why SNS Is Used Before Lambda

The S3 bucket already contains an event notification configuration for the original application.

Instead of introducing overlapping S3 notification rules, the existing SNS topic invokes the Lambda function through an additional subscription.

This approach preserves the original notification workflow while introducing formatted CloudKart order confirmation emails.

### End-to-End Data Flow

```text
Customer Checkout
        |
        v
React Frontend
        |
        v
Node.js REST API
        |
        v
MySQL Transaction
        |
        v
Order Persistence + Inventory Update
        |
        v
Amazon S3 JSON Receipt
        |
        v
Amazon SNS Event Notification
        |
        v
AWS Lambda (Python)
        |
        v
Amazon SNS Formatted Notification
        |
        v
Order Confirmation Email
```

---

## 📦 Amazon S3 Storage

Amazon S3 provides private object storage for application assets and generated order receipts.

```text
S3 Bucket
│
├── products/
│   ├── sony-headphones.jpg
│   ├── samsung-watch.jpg
│   ├── logitech-mouse.jpg
│   ├── keychron-keyboard.jpg
│   ├── jbl-speaker.jpg
│   └── ...
│
└── orders/
    ├── order-1.json
    ├── order-2.json
    └── ...
```

### Example Order Receipt

```json
{
  "application": "CloudKart",
  "order_id": 2,
  "items": [
    {
      "product_id": 1,
      "name": "Sony WH-CH520 Wireless Headphones",
      "quantity": 1,
      "price": "4490.00"
    },
    {
      "product_id": 3,
      "name": "Logitech G502 HERO Gaming Mouse",
      "quantity": 2,
      "price": "3995.00"
    }
  ],
  "total_amount": "12480.00",
  "currency": "INR",
  "status": "Placed",
  "payment_method": "Demo Checkout"
}
```

Receipts also include an order timestamp in the deployed application.

The S3 bucket remains private. Product images are retrieved through the backend rather than exposing the bucket publicly.

[View S3 Order Receipt Screenshot](screenshots/s3-order-receipt.png)

---

## 📧 Automated Email Notifications

AWS Lambda retrieves the generated order receipt and converts the JSON data into a structured, readable order confirmation.

### Lambda Responsibilities

- Receive S3 event information through SNS.
- Filter events belonging to the `orders/` prefix.
- Retrieve the corresponding JSON order receipt.
- Extract order details and product information.
- Format the order confirmation message.
- Publish the formatted notification to the dedicated SNS topic.
- Record execution information in CloudWatch.

### Example Order Confirmation Email

```text
========================================
              CLOUDKART
       Smart Electronics Shopping
========================================

ORDER CONFIRMATION

Dear Demo Customer,

Thank you for shopping with CloudKart!
Your demo order has been successfully placed.

ORDER DETAILS
----------------------------------------
Order ID: CK-002
Order Status: Placed

PRODUCT SUMMARY
----------------------------------------
Sony WH-CH520 Wireless Headphones
Quantity: 1
Subtotal: INR 4,490.00

Logitech G502 HERO Gaming Mouse
Quantity: 2
Subtotal: INR 7,990.00

----------------------------------------
Total Amount: INR 12,480.00
Payment Method: Demo Checkout
----------------------------------------

Your order receipt has been securely
stored in Amazon S3.

Best regards,
Team CloudKart

Powered by AWS Cloud
EC2 | S3 | Lambda | SNS | MySQL

Educational project - No real payment.
========================================
```

The notification is automatically delivered to the confirmed SNS email subscription.

[View Automated Email Screenshot](screenshots/automated-email.png) •
[View Lambda Source Code](lambda/lambda_function.py)

---

## 🔐 Security Implementation

The project incorporates several foundational cloud security practices:

- Dedicated security groups for each application layer.
- Restricted SSH access.
- Backend and database ports restricted to their respective security groups.
- Private S3 bucket with public access blocked.
- IAM roles instead of hardcoded AWS access keys.
- Least-privilege Lambda permissions.
- Environment variables for database credentials.
- Parameterized SQL queries.
- Server-side validation of order quantities and product prices.
- IP-restricted demonstration checkout.
- No customer personal information included in S3 order receipts.
- Git ignore rules for credentials, environment files and private keys.

### AWS Configuration Templates

| Configuration | File |
|---|---|
| EC2 S3 Access Policy | [View Policy](aws-config/ec2-s3-policy.example.json) |
| Lambda Execution Policy | [View Policy](aws-config/lambda-policy.example.json) |
| SNS Topic Policy | [View Policy](aws-config/sns-topic-policy.example.json) |
| Nginx Configuration | [View Configuration](aws-config/nginx.conf.example) |
| systemd Services | [View Services](aws-config/systemd/) |

> AWS credentials, private keys, database passwords and environment-specific configuration values must never be committed to this repository.

---

## 📂 Repository Structure

```text
CloudKart-AWS-Ecommerce/
│
├── architecture/
│   └── AWS-Architecture.md
│
├── aws-config/
│   ├── ec2-s3-policy.example.json
│   ├── lambda-policy.example.json
│   ├── sns-topic-policy.example.json
│   ├── nginx.conf.example
│   └── systemd/
│       ├── cloudkart-backend.service
│       └── fullstack-backend.service
│
├── backend/
│   ├── server.js
│   ├── s3-test.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── cloudkart/
│   ├── frontend/
│   │   ├── src/
│   │   ├── package.json
│   │   ├── package-lock.json
│   │   └── vite.config.js
│   │
│   └── backend/
│       ├── server.js
│       ├── package.json
│       ├── package-lock.json
│       └── .env.example
│
├── database/
│   ├── schema.sql
│   └── seed.sql
│
├── lambda/
│   ├── lambda_function.py
│   ├── requirements.txt
│   └── .env.example
│
├── screenshots/
│   ├── .gitkeep
│   ├── Three-tier-application.png
│   ├── automated-email.png
│   ├── cloudkart-homepage.png
│   ├── ec2-running-instances.png
│   ├── order-confirmation.png
│   ├── s3-order-receipt.png
│   └── shopping-cart.png
│
├── demo/
│   └── CloudKart_AWS_Project_Demo.mp4
│
├── .gitignore
└── README.md
```

---

## ⚙️ Deployment Guide

### Prerequisites

- AWS account with appropriate permissions.
- Three Ubuntu EC2 instances.
- Node.js and npm.
- MySQL Server.
- Nginx.
- Git.
- Amazon S3 bucket.
- Amazon SNS topics.
- AWS Lambda function with Python runtime.

### 1. Clone the Repository

```bash
git clone https://github.com/Gatil1616/CloudKart-AWS-Ecommerce.git

cd CloudKart-AWS-Ecommerce
```

### 2. Configure the Database

Install MySQL on the database instance:

```bash
sudo apt update
sudo apt install mysql-server -y
sudo systemctl enable --now mysql
```

From the repository root on the database instance, create the CloudKart database:

```bash
sudo mysql -e "CREATE DATABASE IF NOT EXISTS cloudkart_db;"
```

Import the database schema and demonstration product data:

```bash
sudo mysql cloudkart_db < database/schema.sql
sudo mysql cloudkart_db < database/seed.sql
```

Create a dedicated application database user and grant only the permissions required by the application.

Configure MySQL to accept connections from the backend instance using private IP connectivity and appropriate security group rules.

The original full-stack application uses a separate database named `fullstack_db`, which must be configured separately if deploying the original application.

### 3. Configure the Backend

On the backend EC2 instance, navigate to the CloudKart backend directory:

```bash
cd cloudkart/backend
npm ci
```

Create the environment configuration:

```bash
cp .env.example .env
nano .env
```

Configure the following environment variables:

```env
PORT=5001
DB_HOST=YOUR_DATABASE_PRIVATE_IP
DB_PORT=3306
DB_USER=YOUR_DATABASE_USER
DB_PASSWORD=YOUR_DATABASE_PASSWORD
DB_NAME=cloudkart_db
AWS_REGION=ap-southeast-2
S3_BUCKET=YOUR_S3_BUCKET_NAME
```

Restrict access to the environment file:

```bash
chmod 600 .env
```

Configure the MySQL authentication requirements. For the trusted RSA public-key configuration, securely obtain the MySQL server's public key and save it as `mysql-public-key.pem` in the CloudKart backend directory.

Do not copy the MySQL server's private key.

Start the application for testing:

```bash
node server.js
```

After testing, stop the manually running application using `Ctrl+C` before configuring the persistent service.

For persistent deployment, configure the backend using the provided systemd service template:

[CloudKart Backend Service](aws-config/systemd/cloudkart-backend.service)

Adjust the service paths to match your installation and copy the configured service file to `/etc/systemd/system/`.

Then run:

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now cloudkart-backend
sudo systemctl status cloudkart-backend
```

### 4. Build the Frontend

On the frontend EC2 instance, navigate to the repository root and run:

```bash
cd cloudkart/frontend
npm ci
npm run build
```

Deploy the generated build files:

```bash
sudo mkdir -p /var/www/fullstack/cloudkart

sudo cp -r dist/. /var/www/fullstack/cloudkart/

sudo chown -R www-data:www-data /var/www/fullstack/cloudkart
```

Configure Nginx using the provided template:

[Nginx Configuration](aws-config/nginx.conf.example)

Replace the backend private IP and authorized checkout IP placeholders with your own configuration values.

Install and enable the configured Nginx site before validating the configuration.

```bash
sudo nginx -t
sudo systemctl reload nginx
```

### 5. Configure AWS Services

#### Amazon S3

- Create a private S3 bucket.
- Enable block public access.
- Attach an appropriate IAM role to the backend EC2 instance.
- Upload product images under the `products/` prefix.
- Ensure image object keys match the database records.

#### Amazon SNS

- Create the original SNS notification topic.
- Create and confirm an email subscription.
- Configure the topic policy to allow S3 event notifications.
- Configure S3 object creation notifications.
- Create a separate CloudKart notification topic.
- Confirm the formatted notification email subscription.

#### AWS Lambda

- Create the Lambda execution role.
- Attach the required S3 read and SNS publish permissions.
- Attach the basic Lambda execution permissions for CloudWatch logging.
- Deploy the Python Lambda function.
- Configure the following environment variables:

```env
SNS_TOPIC_ARN=YOUR_CLOUDKART_SNS_TOPIC_ARN
S3_BUCKET=YOUR_S3_BUCKET_NAME
```

- Subscribe Lambda to the original SNS topic.
- Ensure the SNS topic has permission to invoke Lambda.
- Test the complete order notification workflow.

### 6. Access the Application

```text
http://YOUR_FRONTEND_PUBLIC_IP/cloudkart/
```

### 7. Validate the Deployment

```text
http://YOUR_FRONTEND_PUBLIC_IP/cloudkart/api/health

http://YOUR_FRONTEND_PUBLIC_IP/cloudkart/api/db-test

http://YOUR_FRONTEND_PUBLIC_IP/cloudkart/api/products

http://YOUR_FRONTEND_PUBLIC_IP/cloudkart/api/s3-test
```

> The deployment instructions provide an architectural setup guide. Environment-specific permissions, product images, configuration paths and authentication settings must be supplied for a new deployment.

> EC2 instances may be stopped when not in use to minimize cloud costs. Public IP addresses may change after restarting instances.

---

## 🧪 Testing and Validation

| Test Case | Result |
|---|---|
| Frontend deployment | ✅ Passed |
| Backend API connectivity | ✅ Passed |
| MySQL database connectivity | ✅ Passed |
| Amazon S3 integration | ✅ Passed |
| Product catalogue retrieval | ✅ Passed |
| Product image retrieval | ✅ Passed |
| Shopping cart functionality | ✅ Passed |
| Simulated checkout | ✅ Passed |
| Inventory update | ✅ Passed |
| S3 order receipt generation | ✅ Passed |
| Original SNS email notification | ✅ Passed |
| Lambda manual execution | ✅ Passed |
| Automated Lambda invocation | ✅ Passed |
| Formatted order confirmation email | ✅ Passed |
| End-to-end application workflow | ✅ Passed |

Testing was performed manually on the AWS demonstration deployment.

---

## 🧩 Challenges and Solutions

| Challenge | Implemented Solution |
|---|---|
| EC2 SSH connectivity | Verified security group rules and network configuration |
| Backend-to-database communication | Configured private IP connectivity and MySQL permissions |
| MySQL authentication | Configured compatible authentication using a trusted server public key |
| Frontend API routing | Implemented Nginx reverse proxy |
| Private S3 access | Used IAM roles and AWS SDK integration |
| Application persistence | Configured systemd services |
| Inventory consistency | Implemented SQL transactions and row-level locking |
| Overlapping S3 event notifications | Reused the existing SNS topic as the Lambda trigger |
| Raw JSON email notifications | Developed a Python-based Lambda receipt formatter |
| Repository security | Used environment templates and Git ignore rules |

---

## 📚 Key Learnings

This project provided practical experience in:

### Cloud Computing

- AWS infrastructure deployment.
- Three-tier cloud application architecture.
- Amazon EC2 instance management.
- Amazon VPC and security groups.
- IAM permission management.
- Cloud resource management and cost awareness.

### Data Engineering

- Relational database design.
- SQL transactions and inventory management.
- Structured JSON data generation.
- Cloud object storage integration.
- Event-driven data processing.
- Serverless automation using Python.

### Software Engineering and DevOps

- REST API development.
- Full-stack application deployment.
- Linux server administration.
- Nginx reverse proxy configuration.
- Persistent services using systemd.
- Git and GitHub version control.
- Application debugging and troubleshooting.

---

## 🔮 Future Enhancements

- [ ] HTTPS using SSL/TLS certificates.
- [ ] Private application and database subnets.
- [ ] Application Load Balancer integration.
- [ ] Amazon RDS database migration.
- [ ] Amazon CloudFront integration.
- [ ] Customer authentication and authorization.
- [ ] Amazon SES for HTML and customer-specific emails.
- [ ] Automated testing and CI/CD pipelines.
- [ ] Infrastructure as Code using Terraform.
- [ ] CloudWatch dashboards and alarms.
- [ ] Idempotent order processing and notification deduplication.
- [ ] Retry mechanisms for failed receipt uploads.
- [ ] Containerized deployment using Docker.

---

## ⚠️ Project Scope

CloudKart is an educational cloud engineering project.

- Product prices, ratings and inventory are demonstration data.
- Checkout does not process real payments.
- Emails are delivered to confirmed SNS subscriptions rather than individual customers.
- SNS and S3 event delivery may produce duplicate notifications.
- A database order may remain committed even if the subsequent S3 receipt upload fails.
- The application does not currently implement customer authentication or production-grade HTTPS.
- The project does not implement production-grade high availability or automatic scaling.
- The project is not intended for commercial production use.

Product names and trademarks belong to their respective owners.

---

## 👨‍💻 Author

<div align="center">

### Gatil Dhawan

**B.Tech Computer Science and Engineering**

**Expected Graduation: 2027**

Cloud Computing | Data Analytics | Data Engineering | SQL | Python | AWS

[![GitHub](https://img.shields.io/badge/GitHub-Gatil1616-181717?style=for-the-badge&logo=github)](https://github.com/Gatil1616)

</div>

---

## 🤝 Acknowledgements

This project was developed during hands-on preparation for the HCLTech Cloud Data Engineer training program.

Special thanks to the trainers and mentors who provided guidance throughout the cloud computing learning journey.

### Official Documentation

- [Amazon EC2](https://docs.aws.amazon.com/ec2/)
- [Amazon S3](https://docs.aws.amazon.com/s3/)
- [AWS Lambda](https://docs.aws.amazon.com/lambda/)
- [Amazon SNS](https://docs.aws.amazon.com/sns/)
- [AWS IAM](https://docs.aws.amazon.com/iam/)
- [Amazon VPC](https://docs.aws.amazon.com/vpc/)
- [Amazon CloudWatch](https://docs.aws.amazon.com/cloudwatch/)
- [React](https://react.dev/)
- [Node.js](https://nodejs.org/)
- [MySQL](https://dev.mysql.com/doc/)
- [Nginx](https://nginx.org/en/docs/)

---

<div align="center">

### ⭐ If you find this project useful, consider starring the repository!

![GitHub stars](https://img.shields.io/github/stars/Gatil1616/CloudKart-AWS-Ecommerce?style=social)
![GitHub forks](https://img.shields.io/github/forks/Gatil1616/CloudKart-AWS-Ecommerce?style=social)

**Designed, Developed and Deployed on AWS**

Made with curiosity, consistency and hands-on learning.

</div>
