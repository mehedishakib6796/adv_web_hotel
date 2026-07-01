import { Module, Global } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MailerModule } from '@nestjs-modules/mailer';
import { CustomerModule } from './customer/customer.module';
import { AuthModule } from './auth/auth.module';
import { PusherService } from './pusher.service'; 

@Global() 
@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      
      url: 'postgresql://neondb_owner:npg_MPwzBi9f0mTX@ep-curly-glitter-ah6k9noz-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require',
      autoLoadEntities: true,
      synchronize: true, 
      ssl: {
        rejectUnauthorized: false, 
      },
    }),

    MailerModule.forRoot({
      transport: {
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: {
          user: 'shakibfakir6796@gmail.com',
          pass: 'fuwm fyvc jdfz dydm',
        },
      },
      defaults: {
        from: '"Hotel Management" <shakibfakir6796@gmail.com>',
      },
    }),

    CustomerModule,
    AuthModule,
  ],
  providers: [PusherService], 
  exports: [PusherService],   
})
export class AppModule {}