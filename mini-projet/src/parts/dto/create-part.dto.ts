import {
  IsString,
  IsNotEmpty,
  IsInt,
  Min,
  IsNumber,
} from 'class-validator';
// dto houni ya3mel verification des données d'entrée lors de la création d'une pièce
export class CreatePartDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsInt()
  @Min(0)
  stock: number;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  price: number;
}
