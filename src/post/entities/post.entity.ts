import { User } from '../../user/entities/user.entity';
import { Comment } from '../../comment/entities/comment.entity';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Image } from 'src/image/entities/image.entity';

@ObjectType()
export class Post {
  @Field(type => Int, { description: 'Post ID' })
  id: number;

  @Field({ description: 'Post title' })
  title: string;

  @Field({ description: 'Post content' })
  content: string;

  @Field(type => User, { description: 'Post author' })
  author: User;

  @Field(type => [Comment], { nullable: true, description: 'Post comments' })
  comments?: Comment[];

  images?: Image[]
}