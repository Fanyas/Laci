import { User } from '../../user/entities/user.entity';
import { Subscription } from '../../subscription/entities/subscription.entity';
import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Payment {
  @Field(type => Int, { description: 'Payment ID' })
  id: number;

  @Field(type => User, { description: 'Payment user' })
  user: User;

  @Field(type => Int, { description: 'Payment amount' })
  amount: number;
  
  @Field(type => Date, { description: 'Payment date' })
  date: Date;

  @Field(type => Subscription, { description: 'Payment subscription' })
  subscription?: Subscription;
}