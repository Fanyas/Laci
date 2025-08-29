import { Controller, Get, Post, Body, Patch, Param, Delete, Render, Redirect, HttpException, HttpStatus, Sse, MessageEvent } from '@nestjs/common';
import { Observable, interval } from 'rxjs';
import { map } from 'rxjs/operators';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ParseIntPipe } from '@nestjs/common';
import { ApiExcludeController } from '@nestjs/swagger';

@Controller('users')
@ApiExcludeController()
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @Redirect('/users')
  async create(@Body() createUserDto: CreateUserDto) {
    await this.userService.create(createUserDto);
  }

  @Post('authenticate')
  async authenticate(@Body() { email, password }: { email: string; password: string }) {
    const user = await this.userService.findByEmail(email);
    if (user && user.password === password) {
      return user;
    }
    throw new HttpException('Invalid credentials', HttpStatus.UNAUTHORIZED);
  }

  @Get()
  @Render('users/index')
  async findAll() {
    const users = await this.userService.findAll();
    return { users };
  }

  @Get('add')
  @Render('users/add')
  addUserForm() {
    return { };
  }

  @Get(':id')
  @Render('users/detail')
  async findOne(@Param('id', ParseIntPipe) id: number,) {
    const user = await this.userService.findOne(id);

    if (!user) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }

    return { user };
  }

  @Get(':id/edit')
  @Render('users/edit')
  async editUserForm(@Param('id', ParseIntPipe) id: number) {
    const user = await this.userService.findOne(id);
    return { user };
  }

  @Patch(':id')
  @Redirect('/users')
  async update(@Param('id', ParseIntPipe) id: number, @Body() updateUserDto: UpdateUserDto) {
    await this.userService.update(id, updateUserDto);
  }

  @Delete(':id')
  @Redirect('/users')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.userService.remove(id);
  }
}