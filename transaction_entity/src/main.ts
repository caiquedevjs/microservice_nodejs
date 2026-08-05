import { NestFactory } from '@nestjs/core';
import { TransactionModule } from './transaction.module';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.create(TransactionModule);

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.RMQ, 
    options: {
      urls: ['amqps://qummvcwb:gmBOwSEoSEplVgvd8zKDfoT3v6EdCP1f@campbell.lmq.cloudamqp.com/qummvcwb'], // <-- Porta padrão do servidor RabbitMQ
      queue: 'user_queue',
      queueOptions: {
        durable: true,
      },
    },
  });

  await app.startAllMicroservices();
  await app.listen(process.env.PORT ?? 3001);
}

bootstrap();