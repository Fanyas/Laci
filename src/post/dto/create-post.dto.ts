import { Prisma } from '@prisma/client';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsNumber, MaxLength, IsOptional } from 'class-validator';
import { Field, InputType, Int } from '@nestjs/graphql';

@InputType()
export class CreatePostDto implements Prisma.PostCreateInput {
  @Field({description: 'Post title'})
  @ApiProperty({
    example: 'My First Post',
    description: 'Post title'
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  title: string;

  @Field({description: 'Post content'})
  @ApiProperty({
    example: 'This is the content of my post...',
    description: 'Post content'
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(5000)
  content: string;

  @Field(type => Int, { description: 'Post author ID' })
  @ApiProperty({
    example: 1,
    description: 'ID of the post author'
  })
  @IsNumber()
  @IsNotEmpty()
  authorId: number;

  get author(): Prisma.UserCreateNestedOneWithoutPostsInput {
    return { connect: { id: this.authorId } };
  }
}