import { Args, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { CommentService } from './comment.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { PaginatorTypes } from '@nodeteam/nestjs-prisma-pagination';
import { Comment } from './entities/comment.entity';

@Resolver(() => Comment)
export class CommentResolver {
  constructor(private readonly commentService: CommentService) {}

  @Mutation(() => Comment, { name: 'CreateComment' })
  async create(
    @Args('createCommentDto') createCommentDto: CreateCommentDto
) {
    return await this.commentService.create(createCommentDto);
  }

  @Query(() => [Comment], { name: 'GetAllComments' })
  async findAll(
    @Args('page', {nullable: true, type: () => Int}) page?: number,
    @Args('perPage', {nullable: true, type: () => Int}) perPage?: number,
  ) {
    const result = await this.commentService.findManyPaginated({
      page,
      perPage
    });

    return result.data;
  }

  @Query(() => Comment, { name: 'GetCommentById' })
  async findOne(
    @Args('id', { type: () => Int}) id: number
) {
    return await this.commentService.findOne(id);
  }

  @Mutation(() => Comment, { name: 'UpdateCommentById' })
  async update(
    @Args('id', { type: () => Int}) id: number,
    @Args('updateCommentDto') updateCommentDto: UpdateCommentDto) {
    return await this.commentService.update(id, updateCommentDto);
  }

  @Mutation(() => Comment, { name: 'RemoveCommentById' })
  async remove(
    @Args('id', { type: () => Int}) id: number
) {
    await this.commentService.remove(id);
  }
}