import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Req, Res, UseInterceptors, UploadedFile, ParseIntPipe } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { PostService } from './post.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PaginatorTypes } from '@nodeteam/nestjs-prisma-pagination';
import { Request, Response } from 'express';
import { ApiOperation, ApiTags, ApiBody, ApiResponse, ApiConsumes } from '@nestjs/swagger';
import { setPaginationLinks } from '../utils/pagination.util';
import {
  Post as PostEntity,
  Comment as CommentEntity,
} from '@prisma/client';
import { S3Service } from 'src/s3.service';
import { ImageService } from 'src/image/image.service';
import { RequestTimingInterceptor } from 'src/interceptors/request-timing.interceptor';

@ApiTags('posts')
@UseInterceptors(RequestTimingInterceptor)
@Controller('api/posts')
export class PostApiController {
  constructor(
    private readonly postService: PostService,
    private readonly s3Service: S3Service,
    private readonly imageService: ImageService,
  ) {}

  @ApiOperation({ summary: 'Create a new post' })
  @ApiBody({ type: CreatePostDto })
  @ApiResponse({ status: 201, description: 'Post created successfully' })
  @Post()
  async create(@Body() createPostDto: CreatePostDto) {
    return await this.postService.create(createPostDto);
  }

  @ApiOperation({ summary: 'Get all posts' })
  @ApiResponse({ status: 200, description: 'List of posts' })
  @Get()
  async findAll(
    @Res({ passthrough: true }) res: Response,
    @Req() req: Request,
    @Query('page') page?: number,
    @Query('perPage') perPage?: number,
  ): Promise<PaginatorTypes.PaginatedResult<PostEntity>> {
    const result = await this.postService.findManyPaginated({
      page,
      perPage
    });

    setPaginationLinks(res, req, result.meta);

    return result;
  }

  @ApiOperation({ summary: 'Get post by ID' })
  @ApiResponse({ status: 200, description: 'Post found' })
  @ApiResponse({ status: 404, description: 'Post not found' })
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return await this.postService.findOne(id);
  }

  @ApiOperation({ summary: 'Update post by ID' })
  @ApiBody({ type: UpdatePostDto })
  @ApiResponse({ status: 200, description: 'Post updated successfully' })
  @ApiResponse({ status: 404, description: 'Post not found' })
  @Patch(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() updatePostDto: UpdatePostDto) {
    return await this.postService.update(id, updatePostDto);
  }

  @ApiOperation({ summary: 'Delete post by ID' })
  @ApiResponse({ status: 200, description: 'Post deleted successfully' })
  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.imageService.deletePostFiles(id);
    return await this.postService.remove(id);
  }

  @ApiOperation({ summary: 'Get all post comments' })
  @ApiResponse({ status: 200, description: 'List of post comments' })
  @Get(':id/comments')
  async findPostComments(
    @Res({ passthrough: true }) res: Response,
    @Req() req: Request,
    @Param('id', ParseIntPipe) id: number,
    @Query('page') page?: number,
    @Query('perPage') perPage?: number,
  ): Promise<PaginatorTypes.PaginatedResult<CommentEntity>> {
    const result = await this.postService.findCommentsPaginated({
      where: { postId: id },
      page,
      perPage,
    });

    setPaginationLinks(res, req, result.meta);

    return result;
  }

  @ApiOperation({ summary: 'Get post comment by ID' })
  @ApiResponse({ status: 200, description: 'Post comment found' })
  @Get(':id/comments/:commentId')
  async findPostComment(
    @Param('id', ParseIntPipe) id: number,
    @Param('commentId', ParseIntPipe) commentId: number
  ) {
    return await this.postService.findPostComment(id, commentId);
  }

  @ApiOperation({ summary: 'Upload file to post' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'File upload',
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    }
  })
  @ApiResponse({ status: 201, description: 'File uploaded successfully' })
  @ApiResponse({ status: 400, description: 'Invalid file type' })
  @Post(':id/upload')
  @UseInterceptors(FileInterceptor('file',
    {
    fileFilter: (req, file, callback) => {
      if (!file.mimetype.match(/\/(jpg|jpeg|png|gif)$/)) {
        return callback(new Error('Only image files are allowed!'), false);
      }
      callback(null, true);
    },
    limits: { fileSize: 5 * 1024 * 1024 }
  }))
  async uploadFile(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFile() file: Express.Multer.File
  ) {
    const s3Response = await this.s3Service.uploadFile(file, id);

    const fileRecord = await this.imageService.create(id, {
      fileName: s3Response.originalName,
      fileKey: s3Response.key,
      url: s3Response.url,
    })
    return fileRecord;
  }

  @ApiOperation({ summary: 'Get all files of a post' })
  @ApiResponse({ status: 200, description: 'List of post files' })
  @Get(':id/files')
  async getPostFiles(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return await this.imageService.getPostFiles(id);
  }
}