import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS কনফিগারেশন আপডেট করা হয়েছে যেন লাইভ ও লোকাল সব রিকোয়েস্টই এলাও করে
  app.enableCors({
    origin: true, // এটি আপনার লোকালহোস্ট এবং ভবিষ্যতের লাইভ ফ্রন্টেন্ড লিংক দুটোকেই এক্সেপ্ট করবে
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // ৩. Server Listening (Vercel-এর ডাইনামিক পোর্ট সাপোর্ট করার জন্য আপডেট করা হয়েছে)
  const PORT = process.env.PORT || 3000;
  await app.listen(PORT);

  console.log('-------------------------------------------');
  console.log(`🚀 Hotel Royal Backend is running on port: ${PORT}`);
  console.log('-------------------------------------------');
}

bootstrap();