import {
  Controller,
  Get,
  Patch,
  Param,
  Body,
} from '@nestjs/common';

import { AdminService } from './admin.service';

@Controller('admin')
export class AdminController {

  constructor(
    private adminService: AdminService,
  ) {}

  // 📦 commandes
  @Get('orders')
  getOrders() {
    return this.adminService.getAllOrders();
  }

  // 💰 revenus
  @Get('revenue')
  getRevenue() {
    return this.adminService.getRevenue();
  }

  // 🍔 stats plats
  @Get('foods-count')
  getFoodsCount() {
    return this.adminService.getFoodsCount();
  }

  // 🔄 update status
  @Patch('order/:id')
  updateStatus(
    @Param('id') id: number,
    @Body('status') status: string,
  ) {
    return this.adminService.updateOrderStatus(
      Number(id),
      status,
    );
  }
}