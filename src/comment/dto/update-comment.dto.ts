import { PartialType, OmitType } from '@nestjs/mapped-types';
import { CreateCommentDto } from './create-comment.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, MaxLength, MinLength, IsOptional } from 'class-validator';
import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class UpdateCommentDto extends PartialType(OmitType(CreateCommentDto, ['authorId', 'postId'] as const)) {
  @Field({ nullable: true, description: 'Comment content' })
  @ApiPropertyOptional({
    example: 'Updated comment content',
    description: 'The updated content of the comment',
    minLength: 1,
    maxLength: 1000
  })
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(1000)
  content?: string;

  @Field(type => Date, { nullable: true, description: 'Comment date' })
  @ApiPropertyOptional({
    example: new Date(),
    description: 'The date when the comment was updated'
  })
  @IsOptional()
  date?: Date | string;
}