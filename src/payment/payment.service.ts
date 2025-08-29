import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { UpdatePaymentDto } from './dto/update-payment.dto';
import { PrismaService } from '../prisma/prisma.service';
import { paginator, PaginatorTypes } from '@nodeteam/nestjs-prisma-pagination';
import { Payment as PaymentEntity, Prisma } from '@prisma/client';

const paginate: PaginatorTypes.PaginateFunction = paginator({
  page: 1,
  perPage: 10,
});

@Injectable()
export class PaymentService {
  constructor(private prisma: PrismaService) {}

  async create(createPaymentDto: CreatePaymentDto) {
    const { userId, amount, date, subscriptionId } = createPaymentDto;
    const numericUserId = Number(userId);
    const numericAmount = Number(amount);

    const userExists = await this.prisma.user.findUnique({
      where: { id: numericUserId },
    });
    if (!userExists) {
      throw new NotFoundException(`User with id ${numericUserId} not found`);
    }

    let numericSubscriptionId: number | null = null;
    if (subscriptionId !== undefined && subscriptionId !== null) {
      numericSubscriptionId = Number(subscriptionId);
      const subscriptionExists = await this.prisma.subscription.findUnique({
        where: { id: numericSubscriptionId },
      });
      if (!subscriptionExists) {
        throw new NotFoundException(`Subscription with id ${numericSubscriptionId} not found`);
      }
    }

    const payment = await this.prisma.payment.create({
      data: {
        amount: numericAmount,
        ...(date && { date }),
        userId: numericUserId,
        subscriptionId: numericSubscriptionId,
      },
    });
    return payment;
  }

  async findAll() {
    return this.prisma.payment.findMany();
  }

  async findOne(id: number) {
    const payment = await this.prisma.payment.findUnique({
      where: { id },
    });

    if (!payment) {
      throw new NotFoundException(`Payment with id ${id} not found`);
    }

    return payment;
  }

  async update(id: number, updatePaymentDto: UpdatePaymentDto) {
    await this.findOne(id);
    
    const { amount, ...updateData } = updatePaymentDto;
    const numericAmount = Number(amount);

    const payment = await this.prisma.payment.update({
      where: { id },
      data: {
        ...updateData,
        amount: numericAmount ?? null,
      },
    });
    return payment;
  }

  async remove(id: number) {
    await this.findOne(id);
    
    return this.prisma.payment.delete({
      where: { id },
    });
  }

  async findManyPaginated({where, orderBy, page, perPage}: {
    where?: Prisma.PaymentWhereInput;
    orderBy?: Prisma.PaymentOrderByWithRelationInput;
    page?: number;
    perPage?: number;
  }): Promise<PaginatorTypes.PaginatedResult<PaymentEntity>> {
    return await paginate(
      this.prisma.payment,
      {
        where,
        orderBy,
        include: {
          subscription: true,
        }
      },
      { page, perPage },
    );
  }
}