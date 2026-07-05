import { Controller, Post, Body } from '@nestjs/common';
import { CartService } from './cart.service';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Post('checkout')
  async checkout(@Body() body: any) {
    return this.cartService.checkout(
      body.userId,
      body.paymentMethod,
      body.cart,
    );
  }
}