import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as dotenv from 'dotenv';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import * as hbs from 'hbs';
import * as methodOverride from 'method-override';
import * as bodyParser from 'body-parser';
import { ValidationPipe } from '@nestjs/common';
import { AllExceptionsFilter } from './filter/exception.filter';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

dotenv.config();

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.use(bodyParser.urlencoded({ extended: true }));
  app.use(bodyParser.json());

  app.use(methodOverride((req, res) => {
    if (req.body && typeof req.body === 'object' && '_method' in req.body) {
      const method = req.body._method;
      delete req.body._method;
      return method;
    }
  }));

  app.setBaseViewsDir(join(__dirname, '..', 'views'));
  app.useStaticAssets(join(__dirname, '..', 'public'), {
    index: false,
  });

  hbs.registerPartials(join(__dirname, '..', 'views/partials'));
  app.set('view options', { layout: 'layouts/main' });
  app.setViewEngine('hbs');

  hbs.registerHelper('eq', function (a, b) {
    return a === b;
  });

  app.useGlobalPipes(new ValidationPipe({ transform: true, }));

  app.useGlobalFilters(new AllExceptionsFilter());

  const config = new DocumentBuilder()
  .setTitle('Blog API')
  .setDescription('The blog API description')
  .setVersion('0.1')
  .addTag('users')
  .addTag('posts')
  .addTag('comments')
  .addTag('subscriptions')
  .addTag('payments')
  .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`Application is running on: ${await app.getUrl()}`);
}
bootstrap();
