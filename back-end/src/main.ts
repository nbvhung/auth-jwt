import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ✅ ValidationPipe: Tự động validate data theo DTO
  // Khi frontend gửi data lên, NestJS sẽ kiểm tra theo @IsString(), @IsEmail(), @MinLength()...
  // Nếu data sai → tự động trả lỗi 400 (Bad Request)
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,        // Tự động loại bỏ field không có trong DTO
    forbidNonWhitelisted: true, // Báo lỗi nếu gửi field thừa
    transform: true,        // Tự động chuyển đổi kiểu dữ liệu
  }));

  // ✅ Swagger: Tạo trang web để test API (giống Postman nhưng trên browser)
  // Truy cập tại: http://localhost:3001/api-docs
  const config = new DocumentBuilder()
    .setTitle('My Auth App')
    .setDescription('API đăng nhập/đăng ký cơ bản để học NestJS')
    .setVersion('1.0')
    .addBearerAuth()  // Thêm nút "Authorize" để nhập JWT token
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);

  // ✅ Chạy trên port 3001 (tránh trùng port 3000 của NutriWise)
  await app.listen(3001);
  console.log('🚀 Server đang chạy tại: http://localhost:3001');
  console.log('📚 Swagger API Docs: http://localhost:3001/api-docs');
}
bootstrap();
