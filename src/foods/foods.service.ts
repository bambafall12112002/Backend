import { Injectable } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { Food } from './food.entity';

@Injectable()
export class FoodsService {

  constructor(
    @InjectRepository(Food)
    private foodRepository: Repository<Food>,
  ) {}

  // GET ALL
  findAll() {
    return this.foodRepository.find();
  }

  // CREATE
  create(data: any) {

    const food =
      this.foodRepository.create(data);

    return this.foodRepository.save(food);
  }

  // UPDATE
  async update(
    id: number,
    data: any,
  ) {

    await this.foodRepository.update(
      id,
      data,
    );

    return {
      message: 'Food updated',
    };
  }

  // DELETE
  async remove(id: number) {

    await this.foodRepository.delete(id);

    return {
      message: 'Food deleted',
    };
  }

  async toggleAvailability(id: number) {

  const food = await this.foodRepository.findOne({
    where: { id },
  });

  if (!food) {
    throw new Error("Plat introuvable");
  }

  food.soldOut = !food.soldOut;

  return this.foodRepository.save(food);
}

  // TOGGLE SOLD OUT
  async toggleSoldOut(id: number) {

    const food =
      await this.foodRepository.findOneBy({
        id,
      });

    if (!food) {
      return {
        message: 'Food not found',
      };
    }

    food.soldOut = !food.soldOut;

    return this.foodRepository.save(food);
  }
}