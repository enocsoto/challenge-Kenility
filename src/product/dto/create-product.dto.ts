import { IsString, IsNotEmpty, IsNumber, IsUrl, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateProductDto {
  @IsNotEmpty({ message: 'El nombre del producto no puede estar vacío.' })
  @IsString({ message: 'El nombre debe ser una cadena de texto.' })
  name: string;

  @IsNotEmpty({ message: 'El SKU es obligatorio.' })
  @IsString({ message: 'El SKU debe ser una cadena de texto.' })
  sku: string;

  @IsUrl({}, { message: 'La imagen debe ser una URL válida.' })
  @IsNotEmpty({ message: 'La URL de la imagen no puede estar vacía.' })
  picture: string;

  @Type(() => Number)
  @IsNumber({}, { message: 'El precio debe ser un valor numérico.' })
  @Min(0, { message: 'El precio no puede ser negativo.' })
  price: number;
}
