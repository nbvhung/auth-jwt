import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user/entities/user.entity';
import { AuthModule } from './auth/auth.module';

/**
 * AppModule - Module gốc của ứng dụng
 * 
 * Đây là "trung tâm điều khiển" - nơi khai báo:
 * 1. Kết nối database (TypeORM)
 * 2. Import các feature modules (Auth, User, ...)
 */
@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '123456',
      database: 'my-auth-db',
      entities: [User],
      synchronize: true,
    }),
    AuthModule,
  ],
})
export class AppModule { }
