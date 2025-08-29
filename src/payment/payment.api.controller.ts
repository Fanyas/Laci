import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Res, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { PaymentService } from './payment.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { UpdatePaymentDto } from './dto/update-payment.dto';
import { Payment as PaymentEntity } from '@prisma/client';
import { PaginatorTypes } from '@nodeteam/nestjs-prisma-pagination';
import { ParseIntPipe } from '@nestjs/common';
import { Response, Request } from 'express';
import { setPaginationLinks } from '../utils/pagination.util';

@ApiTags('payments')
@Controller('api/payments')
export class PaymentApiController {
  constructor(private readonly paymentService: PaymentService) {}

  @ApiOperation({ summary: 'Create a new payment' })
  @ApiBody({ type: CreatePaymentDto })
  @ApiResponse({ status: 201, description: 'Payment created successfully' })
  @Post()
  async create(@Body() createPaymentDto: CreatePaymentDto) {
    return await this.paymentService.create(createPaymentDto);
  }

  @ApiOperation({ summary: 'Get all payments' })
  @ApiResponse({ status: 200, description: 'List of payments' })
  @Get()
  async findAll(
    @Res({ passthrough: true }) res: Response,
    @Req() req: Request,
    @Query('page') page?: number,
    @Query('perPage') perPage?: number,
  ): Promise<PaginatorTypes.PaginatedResult<PaymentEntity>> {
    const result = await this.paymentService.findManyPaginated({
      page,
      perPage
    });

    setPaginationLinks(res, req, result.meta);

    return result;
  }

  @ApiOperation({ summary: 'Get payment by ID' })
  @ApiResponse({ status: 200, description: 'Payment found' })
  @ApiResponse({ status: 404, description: 'Payment not found' })
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return await this.paymentService.findOne(id);
  }

  @ApiOperation({ summary: 'Update payment by ID' })
  @ApiBody({ type: UpdatePaymentDto })
  @ApiResponse({ status: 200, description: 'Payment updated successfully' })
  @ApiResponse({ status: 404, description: 'Payment not found' })
  @Patch(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() updatePaymentDto: UpdatePaymentDto) {
    return await this.paymentService.update(id, updatePaymentDto);
  }

  @ApiOperation({ summary: 'Delete payment by ID' })
  @ApiResponse({ status: 200, description: 'Payment deleted successfully' })
  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.paymentService.remove(id);
  }
}