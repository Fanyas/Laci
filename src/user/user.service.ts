import { Injectable, HttpException, HttpStatus, ConflictException, NotFoundException, Inject } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from '../prisma/prisma.service';
import { paginator, PaginatorTypes } from '@nodeteam/nestjs-prisma-pagination';
import * as bcrypt from 'bcrypt';
import {
  Payment as PaymentEntity,
  Post as PostEntity,
  Prisma,
  Subscription as SubscriptionEntity,
  User as UserEntity,
  Comment as CommentEntity
} from '@prisma/client';

const paginate: PaginatorTypes.PaginateFunction = paginator({
  page: 1,
  perPage: 10,
});

@Injectable()
export class UserService {
  private readonly saltRounds = 10;
  
  constructor(
    private prisma: PrismaService,
    @Inject(CACHE_MANAGER) private cacheManager: any
  ) {}

  async create(createUserDto: CreateUserDto) {
    try {
      const hashedPassword = await bcrypt.hash(createUserDto.password, this.saltRounds);
      const user = await this.prisma.user.create({ 
        data: {
          ...createUserDto,
          password: hashedPassword
        } 
      });

      await this.cacheManager.del('users_all');
      
      return user;
    } catch (error) {
      if (error.code === 'P2002' && error.meta.target.includes('email')) {
        throw new ConflictException('Email already exists');
      }
      throw error;
    }
  }

  async comparePasswords(plainPassword: string, hashedPassword: string): Promise<boolean> {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  async findAll() {
    let users = await this.cacheManager.get('users_all');
    
    if (users) {
      console.log('Returning users from cache');
      return users;
    }

    console.log('Cache miss, getting users from database');
    users = await this.prisma.user.findMany();
    
    await this.cacheManager.set('users_all', users);
    
    return users;
  }

  async findOne(id: number) {
    const cacheKey = `user_${id}`;

    let user = await this.cacheManager.get(cacheKey);
    
    if (user) {
      console.log('Returning user from cache');
      return user;
    }

    console.log('Cache miss, getting user from database');
    user = await this.prisma.user.findUnique({
      where: { 
        id: id,
      }, 
    });

    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    await this.cacheManager.set(cacheKey, user);
    
    return user;
  }

  async findByEmail(email: string) {
    const user = await this.prisma.user.findUnique({
      where: { 
        email: email, 
      }, 
    });

    if (!user) {
      throw new NotFoundException(`User with email ${email} not found`);
    }

    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    await this.findOne(id);

    const user = await this.prisma.user.update({
        where: { id },
        data: updateUserDto,
    });

    await this.cacheManager.del(`user_${id}`);
    await this.cacheManager.del('users_all');
    
    return user;
  }

  async remove(id: number) {
    await this.prisma.user.delete({
      where: {
        id: id, 
      },
    });

    await this.cacheManager.del(`user_${id}`);
    await this.cacheManager.del('users_all');
  }

  async findUserPosts(userId: number) {
    await this.findOne(userId);

    return await this.prisma.post.findMany({
      where: { authorId: userId },
    });
  }

  async findUserPost(userId: number, postId: number) {
    await this.findOne(userId);

    const post = await this.prisma.post.findUnique({
      where: {
        authorId: userId,
        id: postId,
      },
    });
    return post;
  }

  async findUserComments(userId: number) {
    await this.findOne(userId);

    return await this.prisma.comment.findMany({
      where: { authorId: userId },
    });
  }

  async findUserComment(userId: number, commentId: number) {
    await this.findOne(userId);

    const comment = await this.prisma.comment.findUnique({
      where: {
        authorId: userId,
        id: commentId,
      },
    });
    return comment;
  }

  async findUserSubscriptions(userId: number) {
    await this.findOne(userId);

    return await this.prisma.subscription.findMany({
      where: { authorId: userId },
    });
  }

  async findUserSubscription(userId: number, subscriptionId: number) {
    await this.findOne(userId);

    const subscription = await this.prisma.subscription.findUnique({
      where: {
        authorId: userId,
        id: subscriptionId,
      },
    });
    return subscription;
  }

  async findUserPayments(userId: number) {
    await this.findOne(userId);

    return await this.prisma.payment.findMany({
      where: { userId: userId },
    });
  }

  async findUserPayment(userId: number, paymentId: number) {
    await this.findOne(userId);

    const payment = await this.prisma.payment.findUnique({
      where: {
        userId: userId,
        id: paymentId,
      },
    });
    return payment;
  }

  // Pagination

  async findManyPaginated({where, orderBy, page, perPage,}: {
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput;
    page?: number;
    perPage?: number;
  }): Promise<PaginatorTypes.PaginatedResult<UserEntity>> {
    return await paginate(
      this.prisma.user,
      { where, orderBy },
      { page, perPage },
    );
  }

  async findPostsPaginated({where, orderBy, page, perPage}: {
    where?: Prisma.PostWhereInput;
    orderBy?: Prisma.PostOrderByWithRelationInput;
    page?: number;
    perPage?: number;
  }): Promise<PaginatorTypes.PaginatedResult<PostEntity>> {
    return await paginate(
       this.prisma.post,
      { where, orderBy },
      { page, perPage },
    )
  }


  async findCommentsPaginated({where, orderBy, page, perPage}: {
    where?: Prisma.CommentWhereInput;
    orderBy?: Prisma.CommentOrderByWithRelationInput;
    page?: number;
    perPage?: number;
  }): Promise<PaginatorTypes.PaginatedResult<CommentEntity>> {
    return await paginate(
      this.prisma.comment,
      { where, orderBy },
      { page, perPage },
    )
  }

  async findSubscriptionsPaginated({where, orderBy, page, perPage}: {
    where?: Prisma.SubscriptionWhereInput;
    orderBy?: Prisma.SubscriptionOrderByWithRelationInput;
    page?: number;
    perPage?: number;
  }): Promise<PaginatorTypes.PaginatedResult<SubscriptionEntity>> {
    return await paginate(
      this.prisma.subscription,
      { where, orderBy },
      { page, perPage },
    )
  }

  async findPaymentsPaginated({where, orderBy, page, perPage}: {
    where?: Prisma.PaymentWhereInput;
    orderBy?: Prisma.PaymentOrderByWithRelationInput;
    page?: number;
    perPage?: number;
  }): Promise<PaginatorTypes.PaginatedResult<PaymentEntity>> {
    return await paginate(
      this.prisma.payment,
      { where, orderBy },
      { page, perPage },
    )
  }
}