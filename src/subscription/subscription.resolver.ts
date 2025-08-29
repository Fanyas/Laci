import { SubscriptionService } from './subscription.service';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { UpdateSubscriptionDto } from './dto/update-subscription.dto';
import { Resolver, Query, Args, Mutation, Int, Parent, Field, ResolveField } from '@nestjs/graphql';
import { Subscription } from './entities/subscription.entity';
import { Payment } from '../payment/entities/payment.entity';

@Resolver(() => Subscription)
export class SubscriptionResolver {
  constructor(private readonly subscriptionService: SubscriptionService) {}

  @Mutation(() => [Subscription], { name: 'GetAllSubscriptions' })
  async create(
    @Args('createSubscriptionDto') createSubscriptionDto: CreateSubscriptionDto
) {
    return await this.subscriptionService.create(createSubscriptionDto);
  }

  @Query(() => [Subscription], { name: 'GetAllSubscriptions' })
  async findAll(
    @Args('page', { nullable: true, type: () => Int }) page?: number,
    @Args('perPage', { nullable: true, type: () => Int }) perPage?: number,
  ) {
    const result = await this.subscriptionService.findManyPaginated({page, perPage});

    return result.data;
  }

  @Query(() => Subscription, { name: 'GetSubscriptionById' })
  async findOne(
    @Args('id', { type: () => Int}) id: number
) {
    return await this.subscriptionService.findOne(id);
  }

  @Mutation(() => Subscription, { name: 'UpdateSubscriptionById' })
  async update(
    @Args('id', { type: () => Int }) id: number,
    @Args('updateSubscriptionDto') updateSubscriptionDto: UpdateSubscriptionDto) {
    return await this.subscriptionService.update(id, updateSubscriptionDto);
  }

  @Mutation(() => Subscription, { name: 'RemoveSubscriptionById' })
  async remove(
    @Args('id', { type: () => Int}) id: number
) {
    await this.subscriptionService.remove(id);
  }

  @ResolveField(() => [Payment], { name: 'GetAllSubscriptionPaymentsById' })
  async findSubscriptionPayments(
    @Parent() subscription: Subscription,
    @Args('page', { nullable: true, type: () => Int }) page?: number,
    @Args('perPage', { nullable: true, type: () => Int }) perPage?: number,
  ) {
    const result = await this.subscriptionService.findPaymentsPaginated({
      where: { subscriptionId: subscription.id },
      page,
      perPage,
    });

    return result;
  }
}