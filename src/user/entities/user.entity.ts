import { Post } from '../../post/entities/post.entity';
import { Comment } from '../../comment/entities/comment.entity';
import { Subscription } from '../../subscription/entities/subscription.entity';
import { Payment } from '../../payment/entities/payment.entity';
import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class User {
  @Field(() => Int, { description: 'User ID' })
  id: number;

  @Field({ description: 'User email' })
  email: string;

  @Field({ description: 'User name' })
  name: string;

  @Field({ description: 'User password' })
  password: string;

  @Field(type => [Post], { nullable: true, description: 'User posts' })
  posts?: Post[];

  @Field(type => [Comment], { nullable: true, description: 'User comments' })
  comments?: Comment[];

  @Field(type => [Subscription], { nullable: true, description: 'Users subscriptions' })
  subscriptions?: Subscription[];

  @Field(type => [Payment], { nullable: true, description: 'Users payments' })
  payments?: Payment[];
}