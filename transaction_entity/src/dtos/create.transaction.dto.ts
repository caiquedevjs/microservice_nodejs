import { 
  IsString, 
  IsNotEmpty, 
  IsNumber, 
  IsPositive, 
  IsEnum, 
  IsUUID 
} from 'class-validator';

// Enum correspondente ao schema do Prisma
export enum TransactionType {
  DEPOSIT = 'DEPOSIT',
  WITHDRAWAL = 'WITHDRAWAL',
  TRANSFER = 'TRANSFER',
}

export class CreateTransactionDto {
  @IsUUID('4', { message: 'O userId deve ser um UUID válido' })
  @IsNotEmpty({ message: 'O ID do usuário é obrigatório' })
  userId!: string;

  @IsNumber({ maxDecimalPlaces: 2 }, { message: 'O valor deve ser um número com até 2 casas decimais' })
  @IsPositive({ message: 'O valor da transação deve ser maior que zero' })
  @IsNotEmpty({ message: 'O valor é obrigatório' })
  amount!: number;

  @IsEnum(TransactionType, { message: 'Tipo de transação inválido. Use DEPOSIT, WITHDRAWAL ou TRANSFER' })
  @IsNotEmpty({ message: 'O tipo de transação é obrigatório' })
  type!: TransactionType;
}