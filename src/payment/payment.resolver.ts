import { PaymentService } from './payment.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { UpdatePaymentDto } from './dto/update-payment.dto';
import { PaginatorTypes } from '@nodeteam/nestjs-prisma-pagination';
import { Args, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { Payment } from './entities/payment.entity';

@Resolver(() => Payment)
export class PaymentResolver {
  constructor(private readonly paymentService: PaymentService) {}

  @Mutation(() => Payment, { name: 'CreatePayment' })
  async create(
    @Args('createPaymentDto') createPaymentDto: CreatePaymentDto
) {
    return await this.paymentService.create(createPaymentDto);
  }

  @Query(() => [Payment], { name: 'GetAllPayments' })
  async findAll(
    @Args('page', { nullable: true, type: () => Int }) page?: number,
    @Args('perPage', { nullable: true, type: () => Int }) perPage?: number,
  ) {
    const result = await this.paymentService.findManyPaginated({
      page,
      perPage
    });

    return result.data;
  }

  @Query(() => Payment, { name: 'GetPaymentById' })
  async findOne(
    @Args('id', { type: () => Int}) id: number
) {
    return await this.paymentService.findOne(id);
  }

  @Mutation(() => Payment, { name: 'UpdatePaymentById' })
  async update(
    @Args('id', { type: () => Int}) id: number,
    @Args('updatePaymentDto') updatePaymentDto: UpdatePaymentDto
) {
    return await this.paymentService.update(id, updatePaymentDto);
  }

  @Mutation(() => Payment, { name: 'RemovePaymentById' })
  async remove(
    @Args('id', { type: () => Int}) id: number
) {
    await this.paymentService.remove(id);
  }
}