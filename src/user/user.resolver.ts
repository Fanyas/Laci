import { Resolver, Query, Mutation, Args, Int, ResolveField, Parent } from '@nestjs/graphql';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { Post } from '../post/entities/post.entity';
import { Comment } from 'src/comment/entities/comment.entity';
import { Subscription } from 'src/subscription/entities/subscription.entity';
import { Payment } from 'src/payment/entities/payment.entity';

@Resolver(() => User)
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @Query(() => [User], { name: 'GetAllUsers' })
  async findAll(
    @Args('page', { nullable: true, type: () => Int }) page?: number,
    @Args('perPage', { nullable: true, type: () => Int }) perPage?: number,
  ) {
    const result = await this.userService.findManyPaginated({ page, perPage });
    return result.data;
  }

  @Query(() => User, { name: 'GetUserById' })
  async findOne(@Args('id', { type: () => Int }) id: number) {
    return this.userService.findOne(id);
  }

  @Mutation(() => User, { name: 'CreateUser' })
  async createUser(@Args('createUserDto') createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Mutation(() => User, { name: 'UpdateUserById' })
  async updateUser(
    @Args('id', { type: () => Int }) id: number,
    @Args('updateUserDto') updateUserDto: UpdateUserDto,
  ) {
    return this.userService.update(id, updateUserDto);
  }

  @Mutation(() => User, { name: 'RemoveUserById' })
  async removeUser(@Args('id', { type: () => Int }) id: number) {
    return this.userService.remove(id);
  }

  @ResolveField(() => [Post], { name: 'GetAllUserPostsById' })
  async findUserPosts(
    @Parent() user: User,
    @Args('page', { nullable: true, type: () => Int }) page?: number,
    @Args('perPage', { nullable: true, type: () => Int }) perPage?: number,
  ) {
    const result = await this.userService.findPostsPaginated({
      where: { authorId: user.id },
      page,
      perPage,
    });
    return result.data;
  }

  @ResolveField(() => [Comment], { name: 'GetAllUserCommentsById' })
  async findUserComments(
    @Parent() user: User,
    @Args('page', { nullable: true, type: () => Int }) page?: number,
    @Args('perPage', { nullable: true, type: () => Int }) perPage?: number,
  ) {
    const result = await this.userService.findCommentsPaginated({
      where: { authorId: user.id },
      page,
      perPage,
    });
    return result.data;
  }

  @ResolveField(() => [Subscription], { name: 'GetAllUserSubscriptionsById' })
  async findUserSubscriptions(
    @Parent() user: User,
    @Args('page', { nullable: true, type: () => Int }) page?: number,
    @Args('perPage', { nullable: true, type: () => Int }) perPage?: number,
  ) {
    const result = await this.userService.findSubscriptionsPaginated({
      where: { authorId: user.id },
      page,
      perPage,
    });
    return result.data;
  }

  @ResolveField(() => [Payment], { name: 'GetAllUserPaymentsById' })
  async findUserPayments(
    @Parent() user: User,
    @Args('page', { nullable: true, type: () => Int }) page?: number,
    @Args('perPage', { nullable: true, type: () => Int }) perPage?: number,
  ) {
    const result = await this.userService.findPaymentsPaginated({
      where: { userId: user.id },
      page,
      perPage,
    });
    return result.data;
  }
}