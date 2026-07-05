import {
  Controller,
  Get,
} from '@nestjs/common';

@Controller()


@Controller('admin')

export class AppController {

  @Get()

  getHome() {

    return {
      message:
        'Food On Line Backend 🚀',
    };
  }
}