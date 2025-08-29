import { DeleteObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import { Injectable, ParseIntPipe } from "@nestjs/common";
import {v4 as uuidv4} from 'uuid'
import { s3Client } from "./s3.config";

@Injectable()
export class S3Service {
    private readonly bucketName = 'lacyimages';

    async uploadFile(file: Express.Multer.File, postId: number) {
        const key = `posts/${postId}/${uuidv4()}-${file.originalname}`;
    
        const command = new PutObjectCommand({
        Bucket: this.bucketName,
        Key: key,
        Body: file.buffer,
        ContentType: file.mimetype,
        });

        await s3Client.send(command);
        
        return {
        url: `https://${this.bucketName}.storage.yandexcloud.net/${key}`,
        key,
        originalName: file.originalname,
        };
    }

    async deleteFile(key: string) {
        const command = new DeleteObjectCommand({
            Bucket: this.bucketName,
            Key: key,
        });

        await s3Client.send(command);
    }
}