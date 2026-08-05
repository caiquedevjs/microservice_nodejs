import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { PrismaService } from './prisma.service';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'USER_MESSAGING_SERVICE',
        transport: Transport.RMQ,
        options: {
          urls: ['amqps://qummvcwb:gmBOwSEoSEplVgvd8zKDfoT3v6EdCP1f@campbell.lmq.cloudamqp.com/qummvcwb'], // <-- Aponta para o mesmo servidor RabbitMQ
          queue: 'user_queue',
          queueOptions: {
            durable: true,
          },
        },
      },
    ]),
  ],
  controllers: [UserController],
  providers: [UserService, PrismaService],
})
export class UserModule {}