import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // === Настройка Swagger ===
  const config = new DocumentBuilder()
    .setTitle('HabitFlow API') // Название твоего проекта
    .setDescription('API для трекера привычек с Telegram и WebSockets')
    .setVersion('1.0')
    .addTag('auth', 'Авторизация')
    .addTag('habits', 'Привычки')
    .addTag('statistics', 'Статистика')
    .addBearerAuth() // Добавляет кнопку "Authorize" для JWT
    .build();

  const document = SwaggerModule.createDocument(app, config);

  // Делаем Swagger доступным по адресу /api
  SwaggerModule.setup('api', app, document, {
    swaggerOptions: {
      persistAuthorization: true, // чтобы токен не слетал при перезагрузке страницы
    },
  });

  // === Запуск сервера ===
  const port = process.env.PORT ?? 3000;
  await app.listen(port);

  console.log(`🚀 Server is running on http://localhost:${port}`);
  console.log(`📚 Swagger UI доступен по адресу: http://localhost:${port}/api`);
}
bootstrap();
