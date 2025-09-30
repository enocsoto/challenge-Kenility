import {
  IsOptional,
  IsString,
  ValidateNested,
  ArrayMinSize,
} from 'class-validator';
import { Type } from 'class-transformer';
import { OrderItemDto } from './order-item.dto';

export class UpdateOrderDto {
  @IsOptional()
  @IsString({ message: 'El nombre del cliente debe ser una cadena de texto.' })
  clientName?: string;

  @IsOptional()
  @ArrayMinSize(1, { message: 'La orden debe contener al menos un producto.' })
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  products?: OrderItemDto[];
}
