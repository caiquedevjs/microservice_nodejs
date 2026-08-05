import { Controller, Post, Body } from '@nestjs/common';
import { UserService } from './user.service';
import {CreateUserDto} from './dtos/create.user.dto';

@Controller()
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post("create")
  create(@Body() data: CreateUserDto) {
    return this.userService.createUser(data);
  }
}
