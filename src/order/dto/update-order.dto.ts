import { PartialType } from '@nestjs/mapped-types';
import { IsOptional, IsString } from 'class-validator';
import { CreateOrderDto } from './create-order.dto';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateOrderDto extends PartialType(CreateOrderDto) {
  @ApiProperty({
    required: false,
    type: 'string',
    description: 'Nombre del cliente.',
    example: 'John Doe',
  })
  @IsOptional()
  @IsString({ message: 'El nombre del cliente debe ser una cadena de texto.' })
  clientName?: string;
}
