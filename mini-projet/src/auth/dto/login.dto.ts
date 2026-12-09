/* logindto y imposi des regles de validation lel les donnees 
eli yjiw men l'utilisateur fi request (POST login) */

/* lena request body lezm ykoun fih mail (format email b @isEmail) w mdp "@isnotempty" 
w fih 6 caracteres minimum b "@minlength" */

import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  password: string;
}