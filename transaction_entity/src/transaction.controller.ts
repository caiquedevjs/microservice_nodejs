import { Controller, Post, Body } from '@nestjs/common';
import { TransactionService } from './transaction.service';
import { CreateTransactionDto } from './dtos/create.transaction.dto';
import { EventPattern, Payload } from '@nestjs/microservices';

@Controller('transactions')
export class TransactionController {
  constructor(private readonly transactionService: TransactionService) {}

  // 1. Apenas escuta o evento de mensageria (RabbitMQ)
  @EventPattern('user_created')
  async handleUserCreated(@Payload() data: { id: string; name: string; mail: string }) {
    console.log('Evento user_created recebido com sucesso:', data);
    // Opcional: salvar/sincronizar o usuário no banco local de Transações se necessário
  }

  // 2. Endpoint HTTP (POST /transactions) para criar uma transação real
  @Post()
  async createTransaction(@Body() dto: CreateTransactionDto) {
    return this.transactionService.createTransaction(dto);
  }
}