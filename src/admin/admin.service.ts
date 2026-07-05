import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Order } from '../orders/order.entity';
import { Food } from '../foods/food.entity';

@Injectable()
export class AdminService {

  constructor(
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,

    @InjectRepository(Food)
    private foodRepository: Repository<Food>,
  ) {}

  // 📦 TOUTES LES COMMANDES
  async getAllOrders() {
    return this.orderRepository.find();
  }

  // 💰 REVENUS TOTAL
  async getRevenue() {
    const orders = await this.orderRepository.find();

    return orders.reduce(
      (sum, order) => sum + order.total,
      0,
    );
  }

  // 🍔 NOMBRE DE PLATS
  async getFoodsCount() {
    return this.foodRepository.count();
  }

  // 🔄 CHANGER STATUS COMMANDE
  async updateOrderStatus(id: number, status: string) {
    await this.orderRepository.update(id, {
  orderStatus: status,
});

    return { message: 'Status mis à jour' };
  }
}