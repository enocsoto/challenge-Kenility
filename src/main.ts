import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger();
    const PORT = process.env.PORT_APP ?? 3000;
    const GLOBAL_PREFIX = 'api';
    const SWAGGER_PATH = 'docs';
  
    app.enableCors({
    origin: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  app.setGlobalPrefix(GLOBAL_PREFIX);

  const config = new DocumentBuilder()
    .setTitle('Challenge Kenility - E-commerce API')
    .setDescription(
      'API documentation for the Kenility Code Challenge (Products and Orders)',
    )
    .setVersion('1.0')
    .addBearerAuth(
      { type: 'http', scheme: 'bearer', bearerFormat: 'JWT', in: 'header' },
      'access-token',
    )
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup(`${GLOBAL_PREFIX}/${SWAGGER_PATH}`, app, document);



  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  await app.listen(PORT);
  logger.log(
    `Application is running on: http://localhost:${PORT}/${GLOBAL_PREFIX}`
  );
  logger.log(
    `Swagger documentation available at: http://localhost:${PORT}/${GLOBAL_PREFIX}/${SWAGGER_PATH}`
  );
}
bootstrap();
