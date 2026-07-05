import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  Patch,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';

import { FileInterceptor } from '@nestjs/platform-express';

import { diskStorage } from 'multer';

import { extname } from 'path';

import { FoodsService } from './foods.service';

@Controller('foods')
export class FoodsController {

  constructor(
    private foodsService: FoodsService,
  ) {}

  // GET ALL FOODS



  @Get()
  findAll() {
    return this.foodsService.findAll();
  }

  // CREATE FOOD
  @Post()
  create(@Body() body) {
    return this.foodsService.create(body);
  }

  // UPDATE FOOD
  @Put(':id')
  update(
    @Param('id') id: number,
    @Body() body,
  ) {
    return this.foodsService.update(
      Number(id),
      body,
    );
  }

  // DELETE FOOD
  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.foodsService.remove(
      Number(id),
    );
  }

  // TOGGLE SOLD OUT
  @Patch(':id/toggle')
  toggle(@Param('id') id: number) {
    return this.foodsService.toggleSoldOut(
      Number(id),
    );
  }

  // UPLOAD IMAGE
  @Post('upload')
  @UseInterceptors(
    FileInterceptor('image', {
      storage: diskStorage({
        destination: './uploads',

        filename: (req, file, callback) => {

          const uniqueName =
            Date.now() +
            extname(file.originalname);

          callback(null, uniqueName);
        },
      }),
    }),
  )

  uploadFile(
    @UploadedFile() file,
  ) {

    return {
      imageUrl:
        `http://localhost:3000/uploads/${file.filename}`,
    };
  }
}