import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Req, Res, UseInterceptors, Header } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ParseIntPipe } from '@nestjs/common';
import { PaginatorTypes } from '@nodeteam/nestjs-prisma-pagination';
import { Request, Response } from 'express';
import {
  User as UserEntity,
  Post as PostEntity,
  Comment as CommentEntity,
  Subscription as SubscriptionEntity,
  Payment as PaymentEntity,
} from '@prisma/client';
import { ApiOperation, ApiTags, ApiBody, ApiResponse } from '@nestjs/swagger';
import { setPaginationLinks } from '../utils/pagination.util';
import { RequestTimingInterceptor } from '../interceptors/request-timing.interceptor';
import { EtagInterceptor } from '../interceptors/etag.interceptor';

@ApiTags('users')
@Controller('api/users')
@UseInterceptors(RequestTimingInterceptor)
export class UserApiController {
  constructor(private readonly userService: UserService) {}

  @ApiOperation({ summary: 'Create a new user' })
  @ApiBody({ type: CreateUserDto })
  @ApiResponse({ status: 201, description: 'User created successfully' })
  @Post()
  async create(@Body() createUserDto: CreateUserDto) {
    return await this.userService.create(createUserDto);
  }

  @ApiOperation({ summary: 'Get all users' })
  @UseInterceptors(EtagInterceptor)
  @Header('Cache-Control', 'private, max-age=3600')
  @ApiResponse({ status: 200, description: 'List of users' })
  @ApiResponse({ status: 304, description: 'Not Modified' })
  @ApiResponse({ status: 404, description: 'Users not found' })
  @Get()
  async findAll(
    @Res({ passthrough: true }) res: Response,
    @Req() req: Request,
    @Query('page') page?: number,
    @Query('perPage') perPage?: number,
  ): Promise<PaginatorTypes.PaginatedResult<UserEntity>> {
    const result = await this.userService.findManyPaginated({
      page,
      perPage
    });

    setPaginationLinks(res, req, result.meta);

    return result;
  }

  @ApiOperation({ summary: 'Get user by ID' })
  @UseInterceptors(EtagInterceptor)
  @Header('Cache-Control', 'private, max-age=3600')
  @ApiResponse({ status: 200, description: 'User found' })
  @ApiResponse({ status: 304, description: 'Not Modified' })
  @ApiResponse({ status: 404, description: 'User not found' })
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return await this.userService.findOne(id);
  }

  @ApiOperation({ summary: 'Update user by ID' })
  @ApiBody({ type: UpdateUserDto })
  @ApiResponse({ status: 200, description: 'User updated successfully' })
  @ApiResponse({ status: 404, description: 'User not found' })
  @Patch(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() updateUserDto: UpdateUserDto) {
    return await this.userService.update(id, updateUserDto);
  }

  @ApiOperation({ summary: 'Delete user by ID' })
  @ApiResponse({ status: 200, description: 'User deleted successfully' })
  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.userService.remove(id);
  }

  @ApiOperation({ summary: 'Get all user posts' })
  @UseInterceptors(EtagInterceptor)
  @Header('Cache-Control', 'private, max-age=3600')
  @ApiResponse({ status: 200, description: 'List of user posts' })
  @Get(':id/posts')
  async findUserPosts(
    @Res({ passthrough: true }) res: Response,
    @Req() req: Request,
    @Param('id', ParseIntPipe) id: number,
    @Query('page') page?: number,
    @Query('perPage') perPage?: number,
  ): Promise<PaginatorTypes.PaginatedResult<PostEntity>> {
    const result = await this.userService.findPostsPaginated({
      where: { authorId: id },
      page,
      perPage,
    });

    setPaginationLinks(res, req, result.meta);

    return result;
  }

  @ApiOperation({ summary: 'Get user post by ID' })
  @ApiResponse({ status: 200, description: 'User post found' })
  @Get(':id/posts/:postId')
  async findUserPost(@Param('id', ParseIntPipe) id: number, @Param('postId', ParseIntPipe) postId: number) {
    return await this.userService.findUserPost(id, postId);
  }

  @ApiOperation({ summary: 'Get all user comments' })
  @ApiResponse({ status: 200, description: 'List of user comments' })
  @Get(':id/comments')
  async findUserComments(
    @Res({ passthrough: true }) res: Response,
    @Req() req: Request,
    @Param('id', ParseIntPipe) id: number,
    @Query('page') page?: number,
    @Query('perPage') perPage?: number,
  ): Promise<PaginatorTypes.PaginatedResult<CommentEntity>> {
    const result = await this.userService.findCommentsPaginated({
      where: { authorId: id },
      page,
      perPage,
    });

    setPaginationLinks(res, req, result.meta);

    return result;
  }

  @ApiOperation({ summary: 'Get user comment by ID' })
  @ApiResponse({ status: 200, description: 'User comment found' })
  @Get(':id/comments/:commentId')
  async findUserComment(@Param('id', ParseIntPipe) id: number, @Param('commentId', ParseIntPipe) commentId: number) {
    return await this.userService.findUserComment(id, commentId);
  }

  @ApiOperation({ summary: 'Get all user subscriptions' })
  @ApiResponse({ status: 200, description: 'List of user subscriptions' })
  @Get(':id/subscriptions')
  async findUserSubscriptions(
    @Res({ passthrough: true }) res: Response,
    @Req() req: Request,
    @Param('id', ParseIntPipe) id: number,
    @Query('page') page?: number,
    @Query('perPage') perPage?: number,
  ): Promise<PaginatorTypes.PaginatedResult<SubscriptionEntity>> {
    const result =  await this.userService.findSubscriptionsPaginated({
      where: { authorId: id },
      page,
      perPage,
    });

    setPaginationLinks(res, req, result.meta);

    return result;
  }

  @ApiOperation({ summary: 'Get user subscription by ID' })
  @ApiResponse({ status: 200, description: 'User subscription found' })
  @Get(':id/subscriptions/:subscriptionId')
  async findUserSubscription(@Param('id', ParseIntPipe) id: number, @Param('subscriptionId', ParseIntPipe) subscriptionId: number) {
    return await this.userService.findUserSubscription(id, subscriptionId);
  }

  @ApiOperation({ summary: 'Get all user payments' })
  @ApiResponse({ status: 200, description: 'List of user payments' })
  @Get(':id/payments')
  async findUserPayments(
    @Res({ passthrough: true }) res: Response,
    @Req() req: Request,
    @Param('id', ParseIntPipe) id: number,
    @Query('page') page?: number,
    @Query('perPage') perPage?: number,
  ): Promise<PaginatorTypes.PaginatedResult<PaymentEntity>> {
    const result = await this.userService.findPaymentsPaginated({
      where: { userId: id },
      page,
      perPage,
    });

    setPaginationLinks(res, req, result.meta);

    return result;
  }
  
  @ApiOperation({ summary: 'Get user payment by ID' })
  @ApiResponse({ status: 200, description: 'User payment found' })
  @Get(':id/payments/:paymentId')
  async findUserPayment(@Param('id', ParseIntPipe) id: number, @Param('paymentId', ParseIntPipe) paymentId: number) {
    return await this.userService.findUserPayment(id, paymentId);
  }
}