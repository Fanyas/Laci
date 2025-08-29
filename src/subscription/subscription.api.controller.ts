import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Res, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { SubscriptionService } from './subscription.service';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { UpdateSubscriptionDto } from './dto/update-subscription.dto';
import { Subscription as SubscriptionEntity, Payment as PaymentEntity } from '@prisma/client';
import { PaginatorTypes } from '@nodeteam/nestjs-prisma-pagination';
import { ParseIntPipe } from '@nestjs/common';
import { Response, Request } from 'express';
import { setPaginationLinks } from '../utils/pagination.util';

@ApiTags('subscriptions')
@Controller('api/subscriptions')
export class SubscriptionApiController {
  constructor(private readonly subscriptionService: SubscriptionService) {}

  @ApiOperation({ summary: 'Create a new subscription' })
  @ApiBody({ type: CreateSubscriptionDto })
  @ApiResponse({ status: 201, description: 'Subscription created successfully' })
  @Post()
  async create(@Body() createSubscriptionDto: CreateSubscriptionDto) {
    return await this.subscriptionService.create(createSubscriptionDto);
  }

  @ApiOperation({ summary: 'Get all subscriptions' })
  @ApiResponse({ status: 200, description: 'List of subscriptions' })
  @Get()
  async findAll(
    @Res({ passthrough: true }) res: Response,
    @Req() req: Request,
    @Query('page') page?: number,
    @Query('perPage') perPage?: number,
  ): Promise<PaginatorTypes.PaginatedResult<SubscriptionEntity>> {
    const result = await this.subscriptionService.findManyPaginated({
      page,
      perPage
    });

    setPaginationLinks(res, req, result.meta);

    return result;
  }

  @ApiOperation({ summary: 'Get subscription by ID' })
  @ApiResponse({ status: 200, description: 'Subscription found' })
  @ApiResponse({ status: 404, description: 'Subscription not found' })
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return await this.subscriptionService.findOne(id);
  }

  @ApiOperation({ summary: 'Update subscription by ID' })
  @ApiBody({ type: UpdateSubscriptionDto })
  @ApiResponse({ status: 200, description: 'Subscription updated successfully' })
  @ApiResponse({ status: 404, description: 'Subscription not found' })
  @Patch(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() updateSubscriptionDto: UpdateSubscriptionDto) {
    return await this.subscriptionService.update(id, updateSubscriptionDto);
  }

  @ApiOperation({ summary: 'Delete subscription by ID' })
  @ApiResponse({ status: 200, description: 'Subscription deleted successfully' })
  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.subscriptionService.remove(id);
  }

  @ApiOperation({ summary: 'Get all payments for a subscription' })
  @ApiResponse({ status: 200, description: 'List of subscription payments' })
  @Get(':id/payments')
  async findSubscriptionPayments(
    @Res({ passthrough: true }) res: Response,
    @Req() req: Request,
    @Param('id', ParseIntPipe) id: number,
    @Query('page') page?: number,
    @Query('perPage') perPage?: number,
  ): Promise<PaginatorTypes.PaginatedResult<PaymentEntity>> {
    const result = await this.subscriptionService.findPaymentsPaginated({
      where: { subscriptionId: id },
      page,
      perPage,
    });

    setPaginationLinks(res, req, result.meta);

    return result;
  }

  @ApiOperation({ summary: 'Get specific payment for a subscription' })
  @ApiResponse({ status: 200, description: 'Payment found' })
  @ApiResponse({ status: 404, description: 'Payment not found' })
  @Get(':id/payments/:paymentId')
  async findSubscriptionPayment(
    @Param('id', ParseIntPipe) subscriptionId: number,
    @Param('paymentId', ParseIntPipe) paymentId: number
  ) {
    return await this.subscriptionService.findSubscriptionPayment(subscriptionId, paymentId);
  }
}