import { S3Client, S3ClientConfig } from "@aws-sdk/client-s3";
import * as dotenv from "dotenv";

const s3Config: S3ClientConfig = {
    region: process.env.YC_REGION,
    credentials: {
        accessKeyId: process.env.YC_ACCESS_KEY_ID!,
        secretAccessKey: process.env.YC_SECRET_ACCESS_KEY!,
    },
    endpoint: 'https://storage.yandexcloud.net',
}

export const s3Client = new S3Client(s3Config);