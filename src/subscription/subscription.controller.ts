import { Controller, Get, Post, Body, Patch, Param, Delete, Render, Redirect, Sse, MessageEvent, ParseIntPipe,} from '@nestjs/common';
import { Observable, interval } from 'rxjs';
import { map } from 'rxjs/operators';
import { SubscriptionService } from './subscription.service';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { UpdateSubscriptionDto } from './dto/update-subscription.dto';
import { ApiExcludeController } from '@nestjs/swagger';

@ApiExcludeController()
@Controller('subscriptions')
export class SubscriptionController {
  constructor(private readonly subscriptionService: SubscriptionService) {}

  @Post()
  @Redirect('/subscriptions')
  async create(@Body() createSubscriptionDto: CreateSubscriptionDto) {
    await this.subscriptionService.create(createSubscriptionDto);
  }

  @Get()
  @Render('subscriptions/index')
  async findAll() {
    const subscriptions = await this.subscriptionService.findAll();
    return { subscriptions };
  }

  @Get('add')
  @Render('subscriptions/add')
  addSubscriptionForm() {
    return {};
  }

  @Get(':id')
  @Render('subscriptions/detail')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const subscription = await this.subscriptionService.findOne(id);
    return { subscription };
  }

  @Get(':id/edit')
  @Render('subscriptions/edit')
  async editSubscriptionForm(@Param('id', ParseIntPipe) id: number) {
    const subscription = await this.subscriptionService.findOne(id);
    return { subscription };
  }

  @Patch(':id')
  @Redirect('/subscriptions')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateSubscriptionDto: UpdateSubscriptionDto,
  ) {
    await this.subscriptionService.update(id, updateSubscriptionDto);
  }

  @Delete(':id')
  @Redirect('/subscriptions')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.subscriptionService.remove(id);
  }
}
