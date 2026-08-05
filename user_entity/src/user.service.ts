import { Inject, Injectable } from '@nestjs/common';
import {PrismaService} from './prisma.service';
import { CreateUserDto } from './dtos/create.user.dto';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService,
    @Inject('USER_MESSAGING_SERVICE') private readonly client: ClientProxy  
  ) {}

  async createUser(data: CreateUserDto) {
   const user = await this.prisma.user.findUnique({
      where: { mail: data.mail },
    }); 
    try{
      if(user){
        throw new Error('Usuario já existe');
      }
    }
    catch(error){
      throw new Error('Usuario já existe');
    }

    const newUser = await this.prisma.user.create({
      data: {
        name: data.name,
        mail: data.mail,
        password: data.password,
      },
    });
    
    this.client.emit('user_created', newUser);
    return newUser;
  }
}
