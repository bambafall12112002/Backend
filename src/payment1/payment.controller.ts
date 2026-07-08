import {
  Body,
  Controller,
  Headers,
  Post,
  Get,
  Param,
} from '@nestjs/common';

import { PaymentService } from './payment.service';

@Controller('payment')
export class PaymentController {
  constructor(
    private readonly paymentService: PaymentService,
  ) {}

  @Post('create')
  async create(@Body() body: any) {
    return this.paymentService.createPayment(

body.userId,

body.customerName,

body.phone,

body.amount,

body.paymentMethod,

body.cart

);
  }

  @Post('webhook')
  async webhook(
    @Body() body: any,
    @Headers('x-signature') signature: string,
  ) {
    return this.paymentService.handleWebhook(
      body,
      signature,
    );
  }

  @Get('status/:orderId')
  async getStatus(
    @Param('orderId') orderId: string,
  ) {
    return this.paymentService.getPaymentStatus(
      orderId,
    );
  }
}