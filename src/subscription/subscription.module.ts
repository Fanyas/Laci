import { Module } from '@nestjs/common';
import { SubscriptionService } from './subscription.service';
import { SubscriptionController } from './subscription.controller';
import { SubscriptionApiController } from './subscription.api.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { SubscriptionResolver } from './subscription.resolver'


@Module({
  imports: [PrismaModule],
  controllers: [SubscriptionController, SubscriptionApiController],
  providers: [SubscriptionService, SubscriptionResolver],
})
export class SubscriptionModule {}
