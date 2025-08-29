import { Module } from '@nestjs/common';
import { CommentService } from './comment.service';
import { CommentController } from './comment.controller';
import { CommentApiController } from './comment.api.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { CommentResolver } from './comment.resolver';

@Module({
  imports: [PrismaModule],
  controllers: [CommentController, CommentApiController],
  providers: [CommentService, CommentResolver],
})
export class CommentModule {}
