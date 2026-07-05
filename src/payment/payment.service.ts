import { Injectable } from '@nestjs/common';
import axios from 'axios';
import * as crypto from 'crypto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Order } from '../orders/order.entity';

@Injectable()
export class PaymentService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
  ) {}

  async createPayment(

userId:number,

customerName:string,

phone:string,

amount:number,

paymentMethod:string,

cart:any[]

) 
  {
    try {

      // ===========================
      // Création de la commande
      // ===========================
console.log("BODY PAYMENT");
console.log({
  userId,
  customerName,
  phone,
  amount,
  paymentMethod,
  cart,
});
      const order = this.orderRepository.create({

    userId,

    customerName,

    phone,

    total: amount,

    paymentMethod,

    items: cart.map(item => ({
    id: item.id,
    name: item.name,
    price: item.price,
    quantity: item.quantity,
})),

    transactionStatus: "pending",

    orderStatus: "En attente",

});

      await this.orderRepository.save(order);

      // ===========================
      // Requête NabooPay
      // ===========================

      const body = {

        method_of_payment: [
          paymentMethod.toLowerCase(),
        ],

        products: [

          {
            name: 'Commande FoodOnline',

            price: amount,

            quantity: 1,

            description:
              'Commande restaurant',
          },

        ],

        customer: {

           first_name: "Client",
  last_name: "FoodOnline",
  phone: phone.startsWith("+221")
    ? phone
    : `+221${phone}`,

        },

        success_url:
`https://stark-deletion-playmaker.ngrok-free.dev/payment/check/${order.id}`,

error_url:
`https://stark-deletion-playmaker.ngrok-free.dev/payment/error`,

        fees_customer_side: false,

        is_escrow: false,
      };

      console.log('===============================');
      console.log('REQUETE NABOOPAY');
      console.log(JSON.stringify(body, null, 2));
      console.log('===============================');
            const response = await axios.post(
        'https://api.naboopay.com/api/v2/transactions',
        body,
        {
          headers: {
            Authorization: `Bearer ${process.env.NABOOPAY_API_KEY}`,
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          timeout: 30000,
        },
      );

      console.log('REPONSE NABOOPAY');
      console.log(response.data);

      // ===========================
      // Sauvegarde de l'ID NabooPay
      // ===========================

      order.nabooOrderId =
        response.data.order_id;

      await this.orderRepository.save(order);

      return response.data;

    } catch (error: any) {

      console.log('===============================');
      console.log('ERREUR NABOOPAY');

      if (error.response) {

        console.log(
          'STATUS :',
          error.response.status,
        );

        console.log(
          'DATA :',
          JSON.stringify(
            error.response.data,
            null,
            2,
          ),
        );

        return {
          success: false,
          status: error.response.status,
          error: error.response.data,
        };
      }

      console.log(
        'MESSAGE :',
        error.message,
      );

      return {
        success: false,
        error: error.message,
      };
    }
  }
    // ==========================================
  // WEBHOOK NABOOPAY
  // ==========================================
  async handleWebhook(
  body: any,
  signature: string,
) {
  try {
    console.log('======================');
    console.log('WEBHOOK NABOOPAY');
    console.log(body);
    console.log('======================');

    // Vérification de la signature
    const secret = process.env.NABOOPAY_WEBHOOK_SECRET!;

    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(JSON.stringify(body))
      .digest('hex');

    if (signature !== expectedSignature) {
      console.log('Signature invalide');

      return {
        success: false,
        message: 'Signature invalide',
      };
    }

    const order = await this.orderRepository.findOne({
      where: {
        nabooOrderId: body.order_id,
      },
    });

    if (!order) {
      console.log('Commande introuvable');

      return {
        success: false,
        message: 'Commande introuvable',
      };
    }

    order.transactionStatus = body.transaction_status;

    switch (body.transaction_status) {
      case 'success':
      case 'completed':
        order.orderStatus = "Acceptée";        
        order.paidAt = new Date();
        break;

      case 'failed':
      case 'cancelled':
        order.orderStatus = "Annulée";
        break;

      default:
        order.orderStatus = "En attente";
    }

    await this.orderRepository.save(order);

    console.log('Commande mise à jour');

    return {
      success: true,
    };
  } catch (error: any) {
    console.log(error);

    return {
      success: false,
      message: error.message,
    };
  }
}
async getPaymentStatus(
  orderId: string,
) {
  const order = await this.orderRepository.findOne({
    where: {
      nabooOrderId: orderId,
    },
  });

  if (!order) {
    return {
      success: false,
      message: 'Commande introuvable',
    };
  }

return {
  success: true,
  status: order.orderStatus,
  transactionStatus: order.transactionStatus,
  order,
};
}

}
