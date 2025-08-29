import { PartialType, OmitType } from '@nestjs/mapped-types';
import { CreatePostDto } from './create-post.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsUrl, IsOptional, MaxLength } from 'class-validator';
import { Prisma } from '@prisma/client';
import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class UpdatePostDto extends PartialType(OmitType(CreatePostDto, ['authorId'] as const)) {
  @Field({nullable: true, description: 'Post title'})
  @ApiPropertyOptional({
    example: 'Updated Post Title',
    description: 'Post title'
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  title?: string;

  @Field({nullable: true, description: 'Post content'})
  @ApiPropertyOptional({
    example: 'Updated content of my post...',
    description: 'Post content'
  })
  @IsOptional()
  @IsString()
  @MaxLength(5000)
  content?: string;
}