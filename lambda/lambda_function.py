
"""
CloudKart - AWS Lambda Order Notification Service

Workflow:
Amazon S3 -> Amazon SNS -> AWS Lambda
-> Amazon SNS -> Email Notification

Processes JSON order receipts and generates
formatted order confirmation emails.
"""

import json
import os
import boto3

from decimal import Decimal
from urllib.parse import unquote_plus


# AWS service clients
s3 = boto3.client("s3")
sns = boto3.client("sns")

# Environment variables
TOPIC_ARN = os.environ["SNS_TOPIC_ARN"]
BUCKET_NAME = os.environ["S3_BUCKET"]


def money(amount):
    """Format monetary values in INR."""

    return f"INR {Decimal(str(amount)):,.2f}"


def lambda_handler(event, context):
    """Process SNS and direct S3 events."""

    s3_records = []

    # Extract S3 event records
    for incoming in event.get("Records", []):

        if incoming.get("EventSource") == "aws:sns":

            message = json.loads(
                incoming["Sns"]["Message"]
            )

            s3_records.extend(
                message.get("Records", [])
            )

        elif "s3" in incoming:

            s3_records.append(incoming)

    # Process order receipts
    for record in s3_records:

        bucket = record["s3"]["bucket"]["name"]

        key = unquote_plus(
            record["s3"]["object"]["key"]
        )

        # Ignore unrelated objects
        if bucket != BUCKET_NAME:
            continue

        if not key.startswith("orders/"):
            continue

        if not key.endswith(".json"):
            continue

        # Retrieve order receipt from S3
        response = s3.get_object(
            Bucket=bucket,
            Key=key
        )

        order = json.loads(
            response["Body"].read().decode("utf-8")
        )

        order_id = order["order_id"]

        formatted_id = f"CK-{int(order_id):03d}"

        product_lines = []

        # Generate product summary
        for item in order["items"]:

            quantity = int(item["quantity"])

            price = Decimal(str(item["price"]))

            subtotal = price * quantity

            product_lines.append(
                f"Product: {item['name']}\n"
                f"Quantity: {quantity}\n"
                f"Unit price: {money(price)}\n"
                f"Subtotal: {money(subtotal)}\n"
            )

        products = "\n".join(product_lines)

        subject = (
            f"CloudKart | Order #{formatted_id} Confirmed"
        )

        # Generate formatted email
        message = f"""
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
Order ID: {formatted_id}
Order Date (UTC): {order["order_date"]}
Order Status: {order["status"]}

PRODUCT SUMMARY
----------------------------------------
{products}
----------------------------------------
Total Amount: {money(order["total_amount"])}
Payment Method: {order["payment_method"]}
----------------------------------------

Your order receipt has been securely
stored in Amazon S3.

Thank you for choosing CloudKart!

Best regards,
Team CloudKart

========================================
Powered by AWS Cloud
EC2 | S3 | Lambda | SNS | MySQL

Educational project - No real payment.
========================================
"""

        # Publish notification
        sns.publish(
            TopicArn=TOPIC_ARN,
            Subject=subject,
            Message=message.strip()
        )

        # CloudWatch execution log
        print(
            f"Notification sent for order {formatted_id}"
        )

    return {
        "statusCode": 200,
        "body": json.dumps(
            "CloudKart notification processing completed"
        )
    }
