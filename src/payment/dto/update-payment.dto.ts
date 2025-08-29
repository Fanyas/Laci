import { PartialType, OmitType } from '@nestjs/mapped-types';
import { CreatePaymentDto } from './create-payment.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsDate, IsOptional, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { Field, InputType, Int } from '@nestjs/graphql';

@InputType()
export class UpdatePaymentDto extends PartialType(OmitType(CreatePaymentDto, ['userId', 'subscriptionId'] as const)) {
  @Field(type => Int, { nullable: true, description: 'Payment amount' })
  @ApiPropertyOptional({
    example: 19.99,
    description: 'Updated payment amount',
    minimum: 0
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  amount?: number;

  @Field(type => Date, { nullable: true, description: 'Payment date' })
  @ApiPropertyOptional({
    example: '2025-04-16T12:00:00Z',
    description: 'Updated payment date'
  })
  @IsOptional()
  @IsDate()
  @Type(() => Date)
  date?: Date | string;
}
