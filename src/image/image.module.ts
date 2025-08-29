import { Module } from "@nestjs/common";
import { PrismaModule } from "src/prisma/prisma.module";
import { PrismaService } from "src/prisma/prisma.service";
import { ImageService } from "./image.service";
import { S3Service } from "src/s3.service";

@Module({
    imports: [PrismaModule],
    controllers: [],
    providers: [PrismaService, ImageService, S3Service],
})
export class ImageModule {}