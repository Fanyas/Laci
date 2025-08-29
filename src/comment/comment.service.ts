import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { PrismaService } from '../prisma/prisma.service';
import { paginator, PaginatorTypes } from '@nodeteam/nestjs-prisma-pagination';
import { Comment as CommentEntity, Prisma } from '@prisma/client';

const paginate: PaginatorTypes.PaginateFunction = paginator({
  page: 1,
  perPage: 10,
});

@Injectable()
export class CommentService {
  constructor(private prisma: PrismaService) {}

  async create(createCommentDto: CreateCommentDto) {
    const { authorId, postId, ...commentData } = createCommentDto;

    const numericAuthorId = Number(authorId);
    const numericPostId = Number(postId);

    const postExists = await this.prisma.post.findUnique({
      where: { id: numericPostId },
    });

    if (!postExists) {
      throw new NotFoundException(`Post with id ${numericPostId} not found`);
    }

    const authorExists = await this.prisma.user.findUnique({
      where: { id: numericAuthorId },
    });

    if (!authorExists) {
      throw new NotFoundException(`Author with id ${numericAuthorId} not found`);
    }

    return this.prisma.comment.create({
      data: {
        ...commentData,
        postId: numericPostId,
        authorId: numericAuthorId,
      }
    });
  }

  async findAll() {
    return this.prisma.comment.findMany();
  }

  async findOne(id: number) {
    const comment = await this.prisma.comment.findUnique({
      where: { id }
    });

    if (!comment) {
      throw new NotFoundException(`Comment with id ${id} not found`);
    }

    return comment;
  }

  async update(id: number, updateCommentDto: UpdateCommentDto) {
    await this.findOne(id);

    return this.prisma.comment.update({
      where: { id },
      data: updateCommentDto
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.comment.delete({
      where: { id },
    });
  }

  async findManyPaginated({where, orderBy, page, perPage}: {
    where?: Prisma.CommentWhereInput;
    orderBy?: Prisma.CommentOrderByWithRelationInput;
    page?: number;
    perPage?: number;
  }): Promise<PaginatorTypes.PaginatedResult<CommentEntity>> {
    return await paginate(
      this.prisma.comment,
      {
        where,
        orderBy
      },
      { page, perPage },
    );
  }
}
