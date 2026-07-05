import { Module } from '@nestjs/common';

import { TypeOrmModule } from '@nestjs/typeorm';

import { AdminController } from './admin.controller';

import { AdminService } from './admin.service';

import { Order } from '../orders/order.entity';

import { Food } from '../foods/food.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Order,
      Food,
    ]),
  ],

  controllers: [
    AdminController,
  ],

  providers: [
    AdminService,
  ],
})
export class AdminModule {}