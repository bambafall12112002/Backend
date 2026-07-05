import { NestFactory } from "@nestjs/core"
import { AppModule } from "./app.module"

import * as bodyParser from "body-parser"
import { ConfigModule } from '@nestjs/config';

ConfigModule.forRoot({
  isGlobal: true,
});

async function bootstrap() {

  const app =
    await NestFactory.create(
      AppModule
    )

  // LIMITE IMAGE

  app.use(
    bodyParser.json({
      limit: "20mb",
    })
  )

  app.use(
    bodyParser.urlencoded({
      limit: "20mb",
      extended: true,
    })
  )

  app.enableCors()

  await app.listen(3000)

  console.log(
    "Backend lancé sur http://localhost:3000"
  )
}

bootstrap()