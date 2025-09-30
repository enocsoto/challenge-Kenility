import {
  IsString,
  IsNotEmpty,
  ValidateNested,
  ArrayMinSize,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateOrderProductDto } from './order-item.dto';
import { ApiProperty } from '@nestjs/swagger';

export class CreateOrderDto {
  @ApiProperty({
    required: true,
    type: 'string',
    description: 'Unique identifier for the order.',
    example: '1234567890',
  })
  @IsNotEmpty({ message: 'Identifier is required.' })
  @IsString({ message: 'Identifier must be a string.' })
  identifier: string;

  @ApiProperty({
    required: true,
    type: 'string',
    description: 'Name of the client.',
    example: 'John Doe',
  })
  @IsNotEmpty({ message: 'Client name is required.' })
  @IsString({ message: 'Client name must be a string.' })
  clientName: string;

  @ApiProperty({
    required: true,
    type: 'array',
    items: {
      type: 'object',
      properties: {
        productId: {
          type: 'string',
          description: 'ID of the product.',
          example: '67392123',
        },
        quantity: {
          type: 'number',
          description: 'Quantity of the product.',
          example: 1,
        },
      },
    },
  })
  @ArrayMinSize(1, { message: 'The order must contain at least one product.' })
  @ValidateNested({ each: true })
  @Type(() => CreateOrderProductDto)
  products: CreateOrderProductDto[];
}
