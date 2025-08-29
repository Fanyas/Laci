import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { paginator, PaginatorTypes } from '@nodeteam/nestjs-prisma-pagination';
import {
  Post as PostEntity,
  Prisma,
  Comment as CommentEntity
} from '@prisma/client';

const paginate: PaginatorTypes.PaginateFunction = paginator({
  page: 1,
  perPage: 10,
});

@Injectable()
export class PostService {
  constructor(private prisma: PrismaService) {}

  async create(createPostDto: CreatePostDto) {
    const { authorId, ...postData } = createPostDto;

    const userExists = await this.prisma.user.findUnique({
      where: { id: authorId },
    });

    if (!userExists) {
      throw new NotFoundException(`Author with id ${authorId} does not exist`);
    }

    return this.prisma.post.create({
      data: {
        ...postData,
        author: {
          connect: { id: authorId },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.post.findMany({
      include: {
        author: true,
        comments: true,
      },
    });
  }

  async findOne(id: number) {
    const post = await this.prisma.post.findUnique({
      where: { id },
      include: {
        author: true,
        comments: true,
      },
    });

    if (!post) {
      throw new NotFoundException(`Post with id ${id} does not exist`);
    }

    return post;
  }

  async update(id: number, updatePostDto: UpdatePostDto) {
    return this.prisma.post.update({
      where: { id },
      data: updatePostDto,
    });
  }

  async remove(id: number) {
    return this.prisma.post.delete({
      where: { id },
    });
  }

  async findPostComments(postId: number) {
    await this.findOne(postId);

    return await this.prisma.comment.findMany({
      where: { postId: postId },
      include: {
        author: true,
      },
    });
  }

  async findPostComment(postId: number, commentId: number) {
    await this.findOne(postId);

    const comment = await this.prisma.comment.findUnique({
      where: {
        id: commentId,
        postId: postId,
      },
      include: {
        author: true,
      },
    });

    if (!comment) {
      throw new NotFoundException(`Comment with id ${commentId} not found for post ${postId}`);
    }

    return comment;
  }

  // Pagination

  async findManyPaginated({where, orderBy, page, perPage}: {
    where?: Prisma.PostWhereInput;
    orderBy?: Prisma.PostOrderByWithRelationInput;
    page?: number;
    perPage?: number;
  }): Promise<PaginatorTypes.PaginatedResult<PostEntity>> {
    return await paginate(
      this.prisma.post,
      { 
        where, 
        orderBy,
      },
      { page, perPage },
    );
  }

  async findCommentsPaginated({where, orderBy, page, perPage}: {
    where?: Prisma.CommentWhereInput;
    orderBy?: Prisma.CommentOrderByWithRelationInput;
    page?: number;
    perPage?: number;
  }): Promise<PaginatorTypes.PaginatedResult<CommentEntity>> {
    return await paginate(
      this.prisma.comment,
      { 
        where, 
        orderBy,
        include: {
          author: true,
        },
      },
      { page, perPage },
    );
  }
}