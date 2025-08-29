import { PostService } from './post.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { Args, Int, Mutation, Parent, Query, ResolveField, Resolver } from '@nestjs/graphql';
import { Post } from './entities/post.entity';
import { Comment } from 'src/comment/entities/comment.entity';

@Resolver(() => Post)
export class PostResolver {
  constructor(private readonly postService: PostService) {}

  @Mutation(() => Post, { name: 'CreatePost' })
  async create(
    @Args('createPostDto') createPostDto: CreatePostDto
) {
    return await this.postService.create(createPostDto);
  }

  @Query(() => [Post], { name: 'GetAllPosts' })
  async findAll(
    @Args('page', { nullable: true, type: () => Int }) page?: number,
    @Args('perPage', { nullable: true, type: () => Int }) perPage?: number,
  ) {
    const result = await this.postService.findManyPaginated({
      page,
      perPage
    });

    return result.data;
  }

  @Query(() => Post, { name: 'GetPostById' })
  async findOne(
    @Args('id', { type: () => Int}) id: number
) {
    return await this.postService.findOne(id);
  }

  @Mutation(() => Post, { name: 'UpdatePostById' })
  async update(
    @Args('id', { type: () => Int}) id: number,
    @Args('updatePostDto') updatePostDto: UpdatePostDto) {
    return await this.postService.update(id, updatePostDto);
  }

  @Mutation(() => Post, { name: 'RemovePostById' })
  async remove(
    @Args('id', { type: () => Int}) id: number
) {
    return await this.postService.remove(id);
  }

  @ResolveField(() => [Comment], { name: 'GetAllPostCommentsById' })
  async findPostComments(
    @Parent() post: Post,
    @Args('page', { nullable: true, type: () => Int }) page?: number,
    @Args('perPage', { nullable: true, type: () => Int }) perPage?: number,
  ) {
    const result = await this.postService.findCommentsPaginated({
      where: { postId: post.id },
      page,
      perPage,
    });

    return result.data;
  }
}