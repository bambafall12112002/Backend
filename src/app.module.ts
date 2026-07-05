import { Module }
from '@nestjs/common';

import { TypeOrmModule }
from '@nestjs/typeorm';

import { AppController }
from './app.controller';

import { AppService }
from './app.service';

import { UsersModule }
from './users/users.module';

import { AuthModule }
from './auth/auth.module';

import { FoodsModule }
from './foods/foods.module';

import { OrdersModule }
from './orders/orders.module';

import { AdminModule }
from './admin/admin.module';

import { ConfigModule } from '@nestjs/config';
import { CartModule } from './cart/cart.module';
import { PaymentModule } from './payment/payment.module';

@Module({

  imports: [

      ConfigModule.forRoot({
  isGlobal: true,
}),

    TypeOrmModule.forRoot({

      type: 'mysql',

      host: 'localhost',

      port: 3306,

      username: 'root',

      password: '',

      database:
        'food_online',

      autoLoadEntities: true,

      synchronize: true,
    }),

    UsersModule,

    AuthModule,

    FoodsModule,

    OrdersModule,

    AdminModule,

    CartModule,
    
    PaymentModule,
  ],

  controllers: [
    AppController,
  ],

  providers: [
    AppService,
  ],



})

export class AppModule {}