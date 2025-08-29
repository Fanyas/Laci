import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { UserApiController } from './user.api.controller';
import { UserResolver } from './user.resolver';
import { CacheModule } from '@nestjs/cache-manager';

@Module({
  imports: [
    PrismaModule,
    CacheModule.register({
      ttl: 5000, // Time to live - 5 seconds
      max: 100 // Maximum number of items in cache
    })
  ],
  controllers: [UserController, UserApiController],
  providers: [UserService, UserResolver],
})
export class UserModule {}