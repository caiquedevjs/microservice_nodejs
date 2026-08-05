import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
export class CreateUserDto  {

    @IsString()
    @IsNotEmpty()
    name!: string;

    @IsEmail()
    @IsNotEmpty()
    mail!: string;

    @IsString()
    @IsNotEmpty()
   
    password!: string ;

}