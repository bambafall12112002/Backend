import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from "typeorm";

@Entity("orders")
export class Order {

  @PrimaryGeneratedColumn()
  id: number;

  @Column("simple-json")
  items: any[];

  @Column()
  total: number;

  @Column()
  userId: number;

  @Column()
  customerName: string;

  @Column()
  phone: string;

  @Column()
  paymentMethod: string;

  @Column({
    default: "pending",
  })
  transactionStatus: string;

  @Column({
    default: "En attente",
  })
  orderStatus: string;

  @Column({
    nullable: true,
  })
  nabooOrderId: string;

  @CreateDateColumn()
  createdAt: Date;

  @Column({
    nullable: true,
  })
  paidAt: Date;
}