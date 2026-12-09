//ki l admin yji bch ybadl role mta3 user ynajm ybadlou l role de tech wala admin 
// == promotion OR demotion

import { IsEnum } from 'class-validator';
import { RolesEnum } from '../../common/enums/role.enum.js';

export class UpdateUserRoleDto {
  @IsEnum(RolesEnum)
  role: RolesEnum;
}