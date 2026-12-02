const {
    S3Client,
    PutObjectCommand,
    GetObjectCommand,
    ListObjectsV2Command
} = require("@aws-sdk/client-s3");

const s3 = new S3Client({
    region: "ap-southeast-2"
});

const BUCKET_NAME = "gatil-project-storage-2026";
const FILE_NAME = "test.txt";

async function testS3() {
    try {
        // Upload a file
        await s3.send(new PutObjectCommand({
            Bucket: BUCKET_NAME,
            Key: FILE_NAME,
            Body: "Hello from my AWS Node.js Backend!",
            ContentType: "text/plain"
        }));

        console.log("File uploaded successfully!");

        // List files
        const files = await s3.send(
            new ListObjectsV2Command({
                Bucket: BUCKET_NAME
            })
        );

        console.log("Files in S3 bucket:");

        files.Contents?.forEach(file => {
            console.log(file.Key);
        });

        // Download file
        const response = await s3.send(
            new GetObjectCommand({
                Bucket: BUCKET_NAME,
                Key: FILE_NAME
            })
        );

        const content = await response.Body.transformToString();

        console.log("File content:", content);
        console.log("S3 integration successful!");

    } catch (error) {
        console.error("S3 Error:", error.message);
    }
}

testS3();
