import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from './user.entity';
import { Order } from '../orders/order.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
  ) {}

  async findAll() {
    const users = await this.userRepository.find();

    const result = await Promise.all(
      users.map(async (user) => {
        const orders = await this.orderRepository.find({
          where: {
            userId: user.id,
          },
          order: {
            createdAt: 'DESC',
          },
        });

        const totalSpent = orders.reduce(
          (sum, order) => sum + order.total,
          0,
        );

        return {
          ...user,
          ordersCount: orders.length,
          totalSpent,
          lastOrder:
            orders.length > 0
              ? orders[0].createdAt
              : null,
        };
      }),
    );

    return result;
  }
}