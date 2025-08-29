import { Controller, Get, Query, Render } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiExcludeController } from '@nestjs/swagger';

@ApiExcludeController()
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('')
  @Render('index')
  root(@Query('auth') auth: string) {
    return {
      title: 'Laci',
      keywords: 'поддержка авторов, эксклюзивный контент, бесплатная подписка, платная подписка, донаты, краудфандинг',
      description: 'Платформа для поддержки создателей контента',
      isAuthenticated: auth === 'true',
    };
  }
  
  @Get('/sign-in')
  @Render('sign-in')
  signInPage() {
    return {
      title: 'Sign In - Laci',
      keywords: 'вход, авторизация',
      description: 'Страница входа на платформу Laci',
      signScript: 'scripts/signIn.js'
    };
  }

  @Get('/sign-up')
  @Render('sign-up')
  signUpPage() {
    return {
      title: 'Sign Up - Laci', 
      keywords: 'регистрация, новый пользователь', 
      description: 'Страница регистрации на платформе Laci',
      signScript: 'scripts/signUp.js',
    };
  }

  @Get('/profile')
  @Render('profile')
  profilePage() {
    return {
      title: 'Профиль - Laci', 
      keywords: 'профиль, пользователь', 
      description: 'Профиль пользователя на платформе Laci',
      extraScript: 'scripts/loadProfile.js',
    };
  }
}