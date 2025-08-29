import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsDate, IsOptional, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { Field, InputType, Int } from '@nestjs/graphql';

@InputType()
export class CreatePaymentDto implements Prisma.PaymentCreateInput {
  @Field(type => Int, { description: 'Payment amount' })
  @ApiProperty({
    example: 9.99,
    description: 'Payment amount',
    minimum: 0
  })
  @IsNumber()
  @Min(0)
  amount: number;

  @Field(type => Date, { nullable: true, description: 'Payment date' })
  @ApiPropertyOptional({
    example: '2025-04-16T12:00:00Z',
    description: 'Payment date'
  })
  @IsOptional()
  @IsDate()
  @Type(() => Date)
  date?: Date | string;

  @Field(type => Int, { description: 'User ID' })
  @ApiProperty({
    example: 1,
    description: 'ID of the user making the payment'
  })
  @IsNumber()
  userId: number;

  @Field(type => Int, { nullable: true, description: 'Subscription ID' })
  @ApiPropertyOptional({
    example: 1,
    description: 'ID of the subscription this payment is for'
  })
  @IsOptional()
  @IsNumber()
  subscriptionId?: number;

  get user(): Prisma.UserCreateNestedOneWithoutPaymentsInput {
    return { connect: { id: this.userId } };
  }

  get subscription(): Prisma.SubscriptionCreateNestedOneWithoutPaymentsInput | undefined {
    if (this.subscriptionId != null) {
      return { connect: { id: this.subscriptionId } };
    }
    return undefined;
  }
}