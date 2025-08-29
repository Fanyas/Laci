import { Controller, Get, Post, Body, Patch, Param, Delete, Render, Redirect, UseInterceptors, UploadedFile } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { RequestTimingInterceptor } from '../interceptors/request-timing.interceptor';
import { PostService } from './post.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { ParseIntPipe } from '@nestjs/common';
import { ApiExcludeController } from '@nestjs/swagger';
import { ImageService } from 'src/image/image.service';
import { S3Service } from 'src/s3.service';
import { HttpAdapterHost } from '@nestjs/core';

@ApiExcludeController()
@Controller('posts')
@UseInterceptors(RequestTimingInterceptor)
export class PostController {
  constructor(
    private readonly postService: PostService,
    private readonly s3Service: S3Service,
    private readonly imageService: ImageService,
    private readonly httpAdapterHost: HttpAdapterHost,
  ) {}

  @Post()
  @Redirect('/posts')
  async create(@Body() createPostDto: CreatePostDto) {
    createPostDto.authorId = Number(createPostDto.authorId);
    await this.postService.create(createPostDto);
  }

  @Get()
  @Render('posts/index')
  async findAll() {
    const posts = await this.postService.findAll();
    return { posts };
  }

  @Get('add')
  @Render('posts/add')
  addPostForm() {
    return {};
  }

  @Post(':id/upload')
  @Redirect()
  @UseInterceptors(FileInterceptor('file', {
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
    await this.imageService.create(id, {
      fileName: s3Response.originalName,
      fileKey: s3Response.key,
      url: s3Response.url,
    });
    return { url: `/posts/${id}` };
  }

  @Get(':id')
  @Render('posts/detail')
  @UseInterceptors(RequestTimingInterceptor)
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const post = await this.postService.findOne(id);
    const files = await this.imageService.getPostFiles(id);
    const lastFile = files[files.length - 1];
    return { post, lastFile };
  }

  @Get(':id/edit')
  @Render('posts/edit')
  async editPostForm(@Param('id', ParseIntPipe) id: number) {
    const post = await this.postService.findOne(id);
    return { post };
  }

  @Patch(':id')
  @Redirect('/posts')
  async update(@Param('id', ParseIntPipe) id: number, @Body() updatePostDto: UpdatePostDto) {
    await this.postService.update(id, updatePostDto);
  }

  @Delete(':id')
  @Redirect('/posts')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.postService.remove(id);
  }
}
