import { PartialType } from '@nestjs/mapped-types';
import { CreatePartDto } from './create-part.dto.js';
// dto houni ya3mel verification des données d'entrée lors de la modification d'une pièce
// partialType ya3ni kol les champs mta3 createPartDto ykounou optional
export class UpdatePartDto extends PartialType(CreatePartDto) {}
