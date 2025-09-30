import { IsNotEmpty, IsInt, IsMongoId, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateOrderProductDto {
  @IsNotEmpty({ message: 'Product ID is required.' })
  @IsMongoId({ message: 'Product ID must be a valid Mongo ID.' })
  productId: string;

  @Type(() => Number)
  @IsInt({ message: 'Quantity must be an integer.' })
  @Min(1, { message: 'Minimum quantity is 1.' })
  quantity: number;
}
