import { Module } from '@nestjs/common';
import { PostService } from './post.service';
import { PostController } from './post.controller';
import { PostApiController } from './post.api.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { PostResolver } from './post.resolver';
import { S3Service } from 'src/s3.service';
import { ImageService } from 'src/image/image.service';

@Module({
  imports: [PrismaModule],
  controllers: [PostController, PostApiController],
  providers: [PostService, PostResolver, S3Service, ImageService],
})
export class PostModule {}