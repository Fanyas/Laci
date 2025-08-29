import { Controller, Get, Post, Body, Patch, Param, Delete, Render, Redirect, Sse, MessageEvent } from '@nestjs/common';
import { Observable, interval } from 'rxjs';
import { map } from 'rxjs/operators';
import { CommentService } from './comment.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { ParseIntPipe } from '@nestjs/common';
import { ApiExcludeController } from '@nestjs/swagger';

@ApiExcludeController()
@Controller('comments')
export class CommentController {
  constructor(private readonly commentService: CommentService) {}

  @Post()
  @Redirect('/comments')
  async create(@Body() createCommentDto: CreateCommentDto) {
    await this.commentService.create(createCommentDto);
  }

  @Get()
  @Render('comments/index')
  async findAll() {
    const comments = await this.commentService.findAll();
    return { comments };
  }

  @Get('add')
  @Render('comments/add')
  addCommentForm() {
    return {};
  }

  @Get(':id')
  @Render('comments/detail')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const comment = await this.commentService.findOne(id);
    return { comment };
  }

  @Get(':id/edit')
  @Render('comments/edit')
  async editCommentForm(@Param('id', ParseIntPipe) id: number) {
    const comment = await this.commentService.findOne(id);
    return { comment };
  }

  @Patch(':id')
  @Redirect('/comments')
  async update(@Param('id', ParseIntPipe) id: number, @Body() updateCommentDto: UpdateCommentDto) {
    await this.commentService.update(id, updateCommentDto);
  }

  @Delete(':id')
  @Redirect('/comments')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.commentService.remove(id);
  }
}
