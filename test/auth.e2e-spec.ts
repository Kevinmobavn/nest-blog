import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';
import { PrismaService } from './../src/prisma/prisma.service';

describe('Authentication (e2e)', () => {
  let app: INestApplication;
  let prisma: PrismaService;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    // Cấu hình ValidationPipe giống như trong main.ts
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();

    prisma = app.get(PrismaService);
  });

  afterAll(async () => {
    await app.close();
  });

  beforeEach(async () => {
    // Xóa dữ liệu User cũ để tránh lỗi trùng lặp Email khi chạy test lại
    await prisma.user.deleteMany();
  });

  describe('Auth Flow', () => {
    const testUser = {
      email: 'test@example.com',
      password: 'password123',
      name: 'Test User',
    };

    it('/users (POST) - Register new user', () => {
      return request(app.getHttpServer())
        .post('/users') // Giả định UserController lắng nghe tại /users
        .send(testUser)
        .expect(201)
        .expect((res) => {
          expect(res.body.email).toBe(testUser.email);
          expect(res.body.password).not.toBe(testUser.password); // Mật khẩu trả về phải được mã hóa
        });
    });

    it('/auth/login (POST) - Login and get Token', async () => {
      // 1. Tạo User trước
      await request(app.getHttpServer()).post('/users').send(testUser);

      // 2. Tiến hành đăng nhập
      return request(app.getHttpServer())
        .post('/auth/login') // Giả định AuthController lắng nghe tại /auth/login
        .send({
          email: testUser.email,
          password: testUser.password,
        })
        .expect(201) // Hoặc 200 tùy vào implementation của bạn
        .expect((res) => {
          expect(res.body).toHaveProperty('accessToken'); // Kiểm tra có trả về token không
        });
    });
  });
});