import { Module } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { PaymentController } from './payment.controller';
import { PaymentApiController } from './payment.api.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { PaymentResolver } from './payment.resolver';

@Module({
  imports: [PrismaModule],
  controllers: [PaymentController, PaymentApiController],
  providers: [PaymentService, PaymentResolver],
})
export class PaymentModule {}
