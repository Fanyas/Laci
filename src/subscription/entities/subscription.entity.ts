import { User } from '../../user/entities/user.entity';
import { Payment } from '../../payment/entities/payment.entity';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { ExpiredDate } from '@prisma/client';

@ObjectType()
export class Subscription {
  @Field(type => Int, { description: 'Subscription ID' })
  id: number;

  @Field({ description: 'Subscription name' })
  level: string;

  @Field(type => Int, { description: 'Subscription price' })
  price: number;

  @Field(type => String, { description: 'Subscription expiry date' })
  expiryDate: ExpiredDate;

  @Field(type => User, { description: 'Subscription author' })
  author: User;

  @Field(type => Payment, {nullable: true, description: 'Subscription payment' })
  payments?: Payment[];
}
