import { Prisma } from '@prisma/client';
import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength, IsStrongPassword } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class CreateUserDto implements Prisma.UserCreateInput {
  @Field({ description: "User email"})
  @ApiProperty({
    example: 'user@example.com',
    description: 'User email address'
  })
  @IsString()
  @IsEmail()
  @IsNotEmpty()
  @MaxLength(254)
  email: string;

  @Field({ description: "User name"})
  @ApiProperty({
    example: 'Username',
    description: 'User display name',
    minLength: 3,
    maxLength: 20
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(20)
  name: string;

  @Field({ description: "User password"})
  @ApiProperty({
    example: 'Password!',
    description: 'User password (min 8 chars)'
  })
  @IsString()
  @IsNotEmpty()
  password: string;
}