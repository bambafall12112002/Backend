import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './order.entity';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,
  ) {}

  async create(data: any) {
    const order = this.orderRepository.create(data);
    return await this.orderRepository.save(order);
  }

  async getSalesChart() {

    const orders = await this.orderRepository.find();

    const result: any[] = [];

    for(let i=6;i>=0;i--){

        const date=new Date();

        date.setDate(date.getDate()-i);

        const day=date.toLocaleDateString();

        const total=orders

        .filter(order=>{

            const d=new Date(order.createdAt);

            return d.toLocaleDateString()===day;

        })

        .reduce(

            (sum,o)=>sum+o.total,

            0,

        );

        result.push({

            day,

            sales:total,

        });

    }

    return result;

}

  async findAll() {
    return await this.orderRepository.find();
  }

  async findOne(id: number) {
    return await this.orderRepository.findOne({
      where: { id },
    });
  }

  async remove(id: number) {
    return await this.orderRepository.delete(id);
  }

  async getRevenueStats() {

  const orders = await this.orderRepository.find();

  const paidOrders = orders.filter(
    order =>
      order.transactionStatus === "success"
  );

  const today = new Date();

  const revenueToday = paidOrders
    .filter(order => {

      const d = new Date(order.createdAt);

      return (
        d.getDate() === today.getDate() &&
        d.getMonth() === today.getMonth() &&
        d.getFullYear() === today.getFullYear()
      );

    })
    .reduce(
      (sum, order) => sum + order.total,
      0,
    );

  const revenueMonth = paidOrders
    .filter(order => {

      const d = new Date(order.createdAt);

      return (
        d.getMonth() === today.getMonth() &&
        d.getFullYear() === today.getFullYear()
      );

    })
    .reduce(
      (sum, order) => sum + order.total,
      0,
    );

  const revenueYear = paidOrders
    .filter(order => {

      const d = new Date(order.createdAt);

      return (
        d.getFullYear() === today.getFullYear()
      );

    })
    .reduce(
      (sum, order) => sum + order.total,
      0,
    );

  const wave = paidOrders.filter(
    o =>
      o.paymentMethod.toLowerCase().includes("wave")
  ).length;

  const orange = paidOrders.filter(
    o =>
      o.paymentMethod.toLowerCase().includes("orange")
  ).length;

  return {

    revenueToday,

    revenueMonth,

    revenueYear,

    wave,

    orange,

    totalOrders: paidOrders.length,

  };

}

  async updateStatus(
  id: number,
  orderStatus: string,
) {
  await this.orderRepository.update(id, {
    orderStatus,
  });

  return this.findOne(id);
}
}