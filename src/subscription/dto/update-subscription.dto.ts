import { PartialType, OmitType } from '@nestjs/mapped-types';
import { CreateSubscriptionDto } from './create-subscription.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNumber, IsEnum, Min, IsOptional } from 'class-validator';
import { ExpiredDate } from '@prisma/client';
import { Field, InputType, Int } from '@nestjs/graphql';

@InputType()
export class UpdateSubscriptionDto extends PartialType(OmitType(CreateSubscriptionDto, ['authorId'] as const)) {
  @Field({ nullable: true, description: 'The subscription level' })
  @ApiPropertyOptional({
    example: 'Premium Plus',
    description: 'The subscription level'
  })
  @IsOptional()
  @IsString()
  level?: string;

  @Field(type => Int, { nullable: true, description: 'The price of the subscription' })
  @ApiPropertyOptional({
    example: 19.99,
    description: 'The price of the subscription',
    minimum: 0
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  price?: number;

  @Field(type => String, { nullable: true, description: 'The expiry date of the subscription' })
  @ApiPropertyOptional({
    enum: ExpiredDate,
    description: 'The expiry date of the subscription',
    example: ExpiredDate.month
  })
  @IsOptional()
  @IsEnum(ExpiredDate)
  expiryDate?: ExpiredDate;
}
