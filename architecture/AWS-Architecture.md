

\# CloudKart — AWS Cloud Architecture



\## 1. System Architecture



```mermaid

flowchart TD

&#x20;   U\["User / Web Browser"]



&#x20;   subgraph AWS\["AWS Cloud - Sydney Region"]

&#x20;       subgraph VPC\["Amazon VPC"]

&#x20;           F\["EC2 - Frontend<br/>React + Nginx"]

&#x20;           B\["EC2 - Backend<br/>Node.js + Express"]

&#x20;           D\["EC2 - Database<br/>MySQL"]



&#x20;           F -->|"REST API - Port 5000/5001"| B

&#x20;           B -->|"SQL - Port 3306"| D

&#x20;       end



&#x20;       S3\["Amazon S3<br/>Private Object Storage"]

&#x20;       SNS1\["Amazon SNS<br/>S3 Event Notifications"]

&#x20;       L\["AWS Lambda<br/>Python Order Processing"]

&#x20;       SNS2\["Amazon SNS<br/>Formatted Notifications"]

&#x20;       IAM\["AWS IAM<br/>Roles and Policies"]

&#x20;       CW\["Amazon CloudWatch<br/>Lambda Logs"]



&#x20;       B <-->|"Product Images and Order Receipts"| S3

&#x20;       S3 -->|"Object Created Event"| SNS1

&#x20;       SNS1 --> L

&#x20;       L -->|"Retrieve Order Receipt"| S3

&#x20;       L --> SNS2

&#x20;       L --> CW

&#x20;       IAM -.-> B

&#x20;       IAM -.-> L

&#x20;   end



&#x20;   U <-->|"HTTP - Port 80"| F

&#x20;   SNS1 --> E1\["Raw Event Email"]

&#x20;   SNS2 --> E2\["Formatted Order Email"]



&#x20;   classDef compute fill:#FF9900,color:#111,stroke:#CC7A00

&#x20;   classDef storage fill:#3F8624,color:#fff,stroke:#286016

&#x20;   classDef database fill:#527FFF,color:#fff,stroke:#3454B4

&#x20;   classDef messaging fill:#D946A8,color:#fff,stroke:#A52D7E

&#x20;   classDef security fill:#DD344C,color:#fff,stroke:#A52235

&#x20;   classDef external fill:#64748B,color:#fff,stroke:#475569



&#x20;   class F,B,L compute

&#x20;   class S3 storage

&#x20;   class D database

&#x20;   class SNS1,SNS2,CW messaging

&#x20;   class IAM security

&#x20;   class U,E1,E2 external

```



\## 2. Order Processing Workflow



```mermaid

sequenceDiagram

&#x20;   actor User

&#x20;   participant React

&#x20;   participant Nginx

&#x20;   participant Node as Node.js Backend

&#x20;   participant DB as MySQL

&#x20;   participant S3 as Amazon S3

&#x20;   participant SNS1 as Event SNS

&#x20;   participant Lambda

&#x20;   participant SNS2 as Notification SNS



&#x20;   User->>React: Browse products

&#x20;   React->>Nginx: Request product catalogue

&#x20;   Nginx->>Node: Forward API request

&#x20;   Node->>DB: Retrieve products

&#x20;   DB-->>Node: Product records

&#x20;   Node-->>React: Product catalogue via Nginx



&#x20;   User->>React: Place demo order

&#x20;   React->>Nginx: POST order request

&#x20;   Nginx->>Node: Forward checkout request

&#x20;   Node->>DB: Validate stock and begin transaction

&#x20;   Node->>DB: Insert customer and order

&#x20;   Node->>DB: Insert order items and update stock

&#x20;   Node->>DB: Commit transaction



&#x20;   Node->>S3: Upload JSON order receipt

&#x20;   S3-->>Node: Upload successful

&#x20;   Node-->>React: Order confirmation via Nginx



&#x20;   S3->>SNS1: Object created event

&#x20;   SNS1->>Lambda: Invoke function

&#x20;   Lambda->>S3: Retrieve order receipt

&#x20;   S3-->>Lambda: JSON order details

&#x20;   Lambda->>Lambda: Format confirmation message

&#x20;   Lambda->>SNS2: Publish notification

&#x20;   SNS2-->>User: Email to subscribed demo inbox

```



\## 3. Network Security



| Component | Port | Allowed Source |

|---|---|---|

| Frontend HTTP | 80 | Public Internet |

| Frontend SSH | 22 | Authorized IP |

| Backend SSH | 22 | Authorized IP |

| Original Backend | 5000 | Frontend Security Group |

| CloudKart Backend | 5001 | Frontend Security Group |

| Database SSH | 22 | Authorized IP |

| MySQL | 3306 | Backend Security Group |



\## 4. Security Features



\- Security group-based communication

\- Private Amazon S3 bucket

\- IAM role-based AWS service access

\- No hardcoded AWS access keys

\- Environment-based database configuration

\- Restricted checkout access through Nginx

\- Parameterized SQL queries

\- Transaction-based inventory management



\## 5. Deployment Scope



This project demonstrates a three-tier AWS application

with event-driven serverless integration.



The application is an educational demonstration.

It does not process real payments or provide

production-grade high availability.



