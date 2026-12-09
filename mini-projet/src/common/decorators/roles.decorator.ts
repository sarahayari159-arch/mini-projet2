/* hetha custom decorator n7otouh 3al endpoints li n7bou lprotectiwhom
generalement lel private endpoints (admin only) */

/* decorators wa7adhom maya7miwch l endpoints lezm m3ahom rolesguards houma
li chya9raw l metadata li fi decorator w ythabtou fi role mta3 l user */


import { SetMetadata } from '@nestjs/common';
import { RolesEnum } from '../enums/role.enum.js';

export const ROLES_KEY = 'roles';

export const Roles = (...roles: RolesEnum[]) =>
  SetMetadata(ROLES_KEY, roles);