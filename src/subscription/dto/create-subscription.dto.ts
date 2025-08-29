import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsEnum, Min } from 'class-validator';
import { Prisma, ExpiredDate } from '@prisma/client';
import { Field, InputType, Int } from '@nestjs/graphql';

@InputType()
export class CreateSubscriptionDto implements Prisma.SubscriptionCreateInput {
  @Field({ description: 'The subscription name' })
  @ApiProperty({
    example: 'Premium',
    description: 'The subscription level'
  })
  @IsString()
  level: string;

  @Field(type => Int, { description: 'The price of the subscription' })
  @ApiProperty({
    example: 9.99,
    description: 'The price of the subscription',
    minimum: 0
  })
  @IsNumber()
  @Min(0)
  price: number;

  @Field(type => String, { description: 'The expiry date of the subscription' })
  @ApiProperty({
    enum: ExpiredDate,
    description: 'The expiry date of the subscription',
    example: ExpiredDate.month
  })
  @IsEnum(ExpiredDate)
  expiryDate: ExpiredDate;

  @Field(type => Int, { description: 'The ID of the subscription author' })
  @ApiProperty({
    example: 1,
    description: 'The ID of the subscription author'
  })
  @IsNumber()
  authorId: number;

  get author(): Prisma.UserCreateNestedOneWithoutSubscriptionsInput {
    return { connect: { id: this.authorId } };
  }
}
