import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, MaxLength, MinLength } from 'class-validator';
import { Prisma } from '@prisma/client';
import { Field, InputType, Int } from '@nestjs/graphql';

@InputType()
export class CreateCommentDto implements Prisma.CommentCreateInput {
  @Field({ description: 'Comment content' })
  @ApiProperty({
    example: 'Great post!',
    description: 'The content of the comment',
    minLength: 1,
    maxLength: 1000
  })
  @IsString()
  @MinLength(1)
  @MaxLength(1000)
  content: string;

  @Field(type => Int, { description: 'Post ID' })
  @ApiProperty({
    example: 1,
    description: 'The ID of the post this comment belongs to'
  })
  @IsNumber()
  postId: number;

  @Field(type => Int, { description: 'Comment Author ID' })
  @ApiProperty({
    example: 1,
    description: 'The ID of the user who wrote the comment'
  })
  @IsNumber()
  authorId: number;

  @Field(type => Date, { nullable: true, description: 'Comment date' })
  @ApiProperty({
    example: new Date(),
    description: 'The date when the comment was created'
  })
  date?: Date | string;

  get post(): Prisma.PostCreateNestedOneWithoutCommentsInput {
    return { connect: { id: this.postId } };
  }

  get author(): Prisma.UserCreateNestedOneWithoutCommentsInput {
    return { connect: { id: this.authorId } };
  }
}