import { IsEmail, IsEnum, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { RolesEnum } from '../../common/enums/role.enum.js';

/* dto hetha nsta3mlouh wa9t l creation mta3 user 
lfar9 binou w bin registerdto anou hetha nsta3mlouh fil post /users wa9tli
ladmin ycreati user (admin only endpoint) */ 

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  username: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsEnum(RolesEnum)
  role: RolesEnum;
}