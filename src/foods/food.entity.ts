import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity()
export class Food {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  price: number;

 

  @Column({ default: false })
  soldOut: boolean;

  @Column("longtext")
  imageUrl: string
}