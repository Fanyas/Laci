import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsOptional, IsString, MaxLength, MinLength, IsStrongPassword } from 'class-validator';
import { Prisma } from '@prisma/client';
import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class UpdateUserDto extends PartialType(CreateUserDto) {
  @Field({nullable: true, description: "User email"})
  @ApiPropertyOptional({
      example: 'user@example.com',
      description: 'User email address'
    })
    @IsOptional()
    @IsString()
    @IsEmail()
    @MaxLength(254)
    email?: string;
    
    @Field({nullable: true, description: "User name"})
    @ApiPropertyOptional({
      example: 'Username',
      description: 'User display name',
      minLength: 3,
      maxLength: 20
    })
    @IsOptional()
    @IsString()
    @MinLength(3)
    @MaxLength(20)
    name?: string;
    
    @Field({nullable: true, description: "User password"})
    @ApiPropertyOptional({
      example: 'Password!',
      description: 'User password (min 8 chars)'
    })
    @IsOptional()
    @IsString()
    //@IsStrongPassword()
    password?: string;;
}
