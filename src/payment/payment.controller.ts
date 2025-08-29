import { Controller, Get, Post, Body, Patch, Param, Delete, Render, Redirect, Sse, MessageEvent, Res } from '@nestjs/common';
import { Observable, interval } from 'rxjs';
import { map } from 'rxjs/operators';
import { PaymentService } from './payment.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { UpdatePaymentDto } from './dto/update-payment.dto';
import { ParseIntPipe } from '@nestjs/common';
import { ApiExcludeController } from '@nestjs/swagger';

@ApiExcludeController()
@Controller('payments')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Post()
  @Redirect('/payments')
  async create(@Body() createPaymentDto: CreatePaymentDto) {
    await this.paymentService.create(createPaymentDto);
  }

  @Get()
  @Render('payments/index')
  async findAll() {
    const payments = await this.paymentService.findAll();
    return { payments };
  }

  @Get('add')
  @Render('payments/add')
  addPaymentForm() {
    return {};
  }

  @Get(':id')
  @Render('payments/detail')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const payment = await this.paymentService.findOne(id);
    return { payment };
  }

  @Get(':id/edit')
  @Render('payments/edit')
  async editPaymentForm(@Param('id', ParseIntPipe) id: number) {
    const payment = await this.paymentService.findOne(id);
    return { payment };
  }

  @Patch(':id')
  @Redirect('/payments')
  async update(@Param('id', ParseIntPipe) id: number, @Body() updatePaymentDto: UpdatePaymentDto) {
    await this.paymentService.update(id, updatePaymentDto);
  }

  @Delete(':id')
  @Redirect('/payments')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.paymentService.remove(id);
  }
}
