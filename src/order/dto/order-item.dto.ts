import { IsNotEmpty, IsInt, IsMongoId, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class CreateOrderProductDto {
  @ApiProperty({
    required: true,
    type: 'string',
    description: 'ID of the product.',
    example: '67392123',
  })
  @IsNotEmpty({ message: 'Product ID is required.' })
  @IsMongoId({ message: 'Product ID must be a valid Mongo ID.' })
  productId: string;

  @ApiProperty({
    required: true,
    type: 'number',
    description: 'Quantity of the product.',
    example: 1,
  })
  @IsNotEmpty({ message: 'Quantity is required.' })
  @Type(() => Number)
  @IsInt({ message: 'Quantity must be an integer.' })
  @Min(1, { message: 'Minimum quantity is 1.' })
  quantity: number;
}
