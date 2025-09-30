import {
  IsString,
  IsNotEmpty,
  ValidateNested,
  ArrayMinSize,
} from 'class-validator';
import { Type } from 'class-transformer';
import { OrderItemDto } from './order-item.dto';

export class CreateOrderDto {
  @IsNotEmpty({ message: 'Client name is required.' })
  @IsString({ message: 'Client name must be a string.' })
  clientName: string;

  @ArrayMinSize(1, { message: 'The order must contain at least one product.' })
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  products: OrderItemDto[];
}
