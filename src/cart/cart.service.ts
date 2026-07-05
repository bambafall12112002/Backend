import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Order } from '../orders/order.entity';
import { CartItem } from './cart-item.interface';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
  ) {}

  // CHECKOUT
 async checkout(
  userId: number,
  paymentMethod: string,
  cart: CartItem[],
) {
  console.log("========== CHECKOUT ==========");
  console.log("User ID :", userId);
  console.log("Paiement :", paymentMethod);
  console.log("Panier :", cart);

  if (!cart || cart.length === 0) {
    return {
      message: "Panier vide",
    };
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const order = this.orderRepository.create({
    userId,
    total,
    paymentMethod,

    // Tu pourras récupérer ces informations plus tard
    customerName: "",
    phone: "",

    orderStatus: "En attente",
    transactionStatus: "pending",

    items: cart,

    createdAt: new Date(),
  });

  const savedOrder =
    await this.orderRepository.save(order);

  console.log(
    "Commande enregistrée :",
    savedOrder,
  );

  return {
    message: "Commande créée avec succès",
    order: savedOrder,
  };
}

  // TOUTES LES COMMANDES
  async getAllOrders() {
    return await this.orderRepository.find({
      order: {
        id: 'DESC',
      },
    });
  }

  // UNE COMMANDE
  async getOrder(id: number) {
    return await this.orderRepository.findOne({
      where: {
        id,
      },
    });
  }

  // SUPPRIMER
  async deleteOrder(id: number) {
    return await this.orderRepository.delete(id);
  }
}