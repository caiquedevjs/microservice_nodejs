import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '../generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import 'dotenv/config';
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor() {
    // Cria a pool de conexões do PostgreSQL
    const pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });

    // Passa a pool para o adaptador do Prisma
    const adapter = new PrismaPg(pool);

    // Inicializa o PrismaClient herdado
    super({ adapter });
  }

  // Hook do NestJS: executa ao iniciar o módulo
  async onModuleInit() {
    await this.$connect();
  }

  // Hook do NestJS: executa ao encerrar a aplicação
  async onModuleDestroy() {
    await this.$disconnect();
  }
}