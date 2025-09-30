import { IsNotEmpty, IsInt, IsMongoId, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class OrderItemDto {
  @IsNotEmpty()
  @IsMongoId({ message: 'El ID del producto debe ser un ID de Mongo válido.' })
  productId: string;

  @Type(() => Number)
  @IsInt({ message: 'La cantidad debe ser un número entero.' })
  @Min(1, { message: 'La cantidad mínima es 1.' })
  quantity: number;
}
