import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { UpdateSubscriptionDto } from './dto/update-subscription.dto';
import { PrismaService } from '../prisma/prisma.service';
import { paginator, PaginatorTypes } from '@nodeteam/nestjs-prisma-pagination';
import { Subscription as SubscriptionEntity, Prisma, Payment as PaymentEntity } from '@prisma/client';

const paginate: PaginatorTypes.PaginateFunction = paginator({
  page: 1,
  perPage: 10,
});

@Injectable()
export class SubscriptionService {
  constructor(private prisma: PrismaService) {}

  async create(createSubscriptionDto: CreateSubscriptionDto) {
    const { level, price, expiryDate, authorId } = createSubscriptionDto;
    const numericAuthorId = Number(authorId);
    const numericPrice = Number(price);

    const authorExists = await this.prisma.user.findUnique({
      where: { id: numericAuthorId },
    });
    if (!authorExists) {
      throw new NotFoundException(`Author with id ${numericAuthorId} does not exist`);
    }

    const existingSubscription = await this.prisma.subscription.findFirst({
      where: {
        authorId: numericAuthorId,
        level: level,
      },
    });
    if (existingSubscription) {
      throw new ConflictException(
        `Subscription with level "${level}" already exists for this author`
      );
    }

    return this.prisma.subscription.create({
      data: {
        level,
        price: numericPrice,
        expiryDate,
        authorId: numericAuthorId,
      }
    });
  }

  async findAll() {
    return this.prisma.subscription.findMany();
  }

  async findOne(id: number) {
    const subscription = await this.prisma.subscription.findUnique({
      where: { id }
    });

    if (!subscription) {
      throw new NotFoundException(`Subscription with id ${id} not found`);
    }

    return subscription;
  }

  async update(id: number, updateSubscriptionDto: UpdateSubscriptionDto) {
    await this.findOne(id);

    return this.prisma.subscription.update({
      where: { id },
      data: updateSubscriptionDto
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    
    return this.prisma.subscription.delete({
      where: { id }
    });
  }

  async findManyPaginated({where, orderBy, page, perPage}: {
    where?: Prisma.SubscriptionWhereInput;
    orderBy?: Prisma.SubscriptionOrderByWithRelationInput;
    page?: number;
    perPage?: number;
  }): Promise<PaginatorTypes.PaginatedResult<SubscriptionEntity>> {
    return await paginate(
      this.prisma.subscription,
      {
        where,
        orderBy
      },
      { page, perPage },
    );
  }

  async findSubscriptionPayment(subscriptionId: number, paymentId: number) {
    await this.findOne(subscriptionId);

    const payment = await this.prisma.payment.findUnique({
      where: {
        id: paymentId,
        subscriptionId: subscriptionId,
      }
    });

    if (!payment) {
      throw new NotFoundException(`Payment with id ${paymentId} not found for subscription ${subscriptionId}`);
    }

    return payment;
  }

  async findPaymentsPaginated({where, orderBy, page, perPage}: {
    where?: Prisma.PaymentWhereInput;
    orderBy?: Prisma.PaymentOrderByWithRelationInput;
    page?: number;
    perPage?: number;
  }): Promise<PaginatorTypes.PaginatedResult<PaymentEntity>> {
    return await paginate(
      this.prisma.payment,
      {
        where,
        orderBy
      },
      { page, perPage },
    );
  }
}
