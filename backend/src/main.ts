import { NestFactory } from '@nestjs/core';
import * as cookieParser from 'cookie-parser';
import { AppModule } from './app.module';

async function bootstrap() {
    const app = await NestFactory.create(AppModule, { logger: ['log'] });
    app.enableCors({ origin: process.env.CORS_ORIGIN });
    app.use(cookieParser());
    await app.listen(4000);
}
bootstrap();
