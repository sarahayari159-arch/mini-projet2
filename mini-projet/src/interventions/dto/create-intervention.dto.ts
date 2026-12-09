
import {
  IsString,
  IsNotEmpty,
  IsInt,
  IsPositive,
  IsArray,
  ArrayNotEmpty,
  ArrayUnique,
} from 'class-validator';

import { Type } from 'class-transformer';

export class CreateInterventionDto {
  @IsString()
  @IsNotEmpty()
  description: string;

  @Type(() => Number)
  @IsInt()
  @IsPositive()
  deviceId: number;

  @IsArray()
  @ArrayNotEmpty()
  @ArrayUnique()
  @Type(() => Number)
  @IsInt({ each: true })
  @IsPositive({ each: true })
  sparePartIds: number[];
}
