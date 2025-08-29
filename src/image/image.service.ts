import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { S3Service } from "src/s3.service";

@Injectable()
export class ImageService {
    constructor(
        private prisma: PrismaService,
        private s3Service: S3Service,
    ) {}

    async create(
        postId: number,
        data:{
            fileName: string,
            fileKey: string,
            url: string,
        }
    ) {
        return await this.prisma.image.create({
            data: {
                postId,
                ...data,
            },
        })
    }

    async deletePostFiles(postId: number) {
        const files = await this.prisma.image.findMany({
            where: {
                postId,
            },
        });

        await Promise.all(
            files.map(file => this.s3Service.deleteFile(file.fileKey))
        );

        return await this.prisma.image.deleteMany({
            where: {
                postId,
            },
        })
    }

    async getPostFiles(postId: number) {
        return await this.prisma.image.findMany({
            where: {
                postId,
            },
        })
    }
}