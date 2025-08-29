import { User } from '../../user/entities/user.entity';
import { Post } from '../../post/entities/post.entity';
import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Comment {
  @Field(type => Int, { description: 'Comment ID' })
  id: number;

  @Field({ description: 'Comment content' })
  content: string;

  @Field(type => Post, { description: 'Comment post' })
  post: Post;

  @Field(type => User, { description: 'Comment author' })
  author: User;

  @Field(type => Date, { description: 'Comment date' })
  date: Date;
}