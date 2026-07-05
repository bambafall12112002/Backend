import {
  Controller,
  Get,
  Post,
 Patch,
  Body,
  Param,
} from "@nestjs/common";
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {

  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  create(@Body() body: any) {
    return this.ordersService.create(body);
  }

  @Get()
  findAll() {
    return this.ordersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.ordersService.findOne(id);
  }

  @Get("stats/revenue")
getRevenueStats() {
  return this.ordersService.getRevenueStats();
}

@Get("stats/chart")
chart() {
    return this.ordersService.getSalesChart();
}

  @Patch(":id/status")
async updateStatus(
  @Param("id") id: number,
  @Body() body: any,
) {
  return this.ordersService.updateStatus(
    Number(id),
    body.orderStatus,
  );
}
}