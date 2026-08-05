import { Injectable } from '@nestjs/common';
import {PrismaService} from "./prisma.service";
import { CreateTransactionDto } from './dtos/create.transaction.dto';

@Injectable()
export class TransactionService {
  constructor(private readonly prismaService: PrismaService) {}

   async createTransaction(data: CreateTransactionDto) {

    try{
         const newTransaction = await this.prismaService.transaction.create({
      data: {
      userId: data.userId,
      amount: data.amount, 
      type: data.type, 
    },
  });
  return newTransaction;
  }
    catch(error){
      throw new Error('Erro ao criar uma transação: ' );
    
  }
 


   }
  }
