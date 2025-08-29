import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsNumber, IsOptional } from 'class-validator';
import { Field, InputType, Int } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';

@InputType()
export class CreateImageDto {
  @ApiProperty({ description: 'Original file name' })
  @IsString()
  @IsNotEmpty()
  fileName: string;

  @ApiProperty({ description: 'File path in S3 storage' })
  @IsString()
  @IsNotEmpty()
  fileKey: string;
  
  @ApiProperty({ description: 'Full URL to access the file' })
  @IsString()
  @IsNotEmpty()
  url: string;

  @ApiPropertyOptional({ description: 'Post Id'})
  @IsOptional()
  @IsNumber()
  postId?: number;

  get post(): Prisma.PostCreateNestedOneWithoutImagesInput | undefined {
    if (this.postId != null) {
      return { connect: { id: this.postId } };
    }
    return undefined;
  }
}