import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Res, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { CommentService } from './comment.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { Comment as CommentEntity } from '@prisma/client';
import { PaginatorTypes } from '@nodeteam/nestjs-prisma-pagination';
import { ParseIntPipe } from '@nestjs/common';
import { Response, Request } from 'express';
import { setPaginationLinks } from '../utils/pagination.util';

@ApiTags('comments')
@Controller('api/comments')
export class CommentApiController {
  constructor(private readonly commentService: CommentService) {}

  @ApiOperation({ summary: 'Create a new comment' })
  @ApiBody({ type: CreateCommentDto })
  @ApiResponse({ status: 201, description: 'Comment created successfully' })
  @Post()
  async create(@Body() createCommentDto: CreateCommentDto) {
    return await this.commentService.create(createCommentDto);
  }

  @ApiOperation({ summary: 'Get all comments' })
  @ApiResponse({ status: 200, description: 'List of comments' })
  @Get()
  async findAll(
    @Res({ passthrough: true }) res: Response,
    @Req() req: Request,
    @Query('page') page?: number,
    @Query('perPage') perPage?: number,
  ): Promise<PaginatorTypes.PaginatedResult<CommentEntity>> {
    const result = await this.commentService.findManyPaginated({
      page,
      perPage
    });

    setPaginationLinks(res, req, result.meta);

    return result;
  }

  @ApiOperation({ summary: 'Get comment by ID' })
  @ApiResponse({ status: 200, description: 'Comment found' })
  @ApiResponse({ status: 404, description: 'Comment not found' })
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return await this.commentService.findOne(id);
  }

  @ApiOperation({ summary: 'Update comment by ID' })
  @ApiBody({ type: UpdateCommentDto })
  @ApiResponse({ status: 200, description: 'Comment updated successfully' })
  @ApiResponse({ status: 404, description: 'Comment not found' })
  @Patch(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() updateCommentDto: UpdateCommentDto) {
    return await this.commentService.update(id, updateCommentDto);
  }

  @ApiOperation({ summary: 'Delete comment by ID' })
  @ApiResponse({ status: 200, description: 'Comment deleted successfully' })
  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.commentService.remove(id);
  }
}