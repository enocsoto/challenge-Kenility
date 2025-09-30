import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsUrl,
  Min,
  MinLength,
  IsOptional,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateProductDto {
  @IsNotEmpty({ message: 'Product name cannot be empty.' })
  @IsString({ message: 'Name must be a string.' })
  @MinLength(3, { message: 'Name must have at least 3 characters.' })
  name: string;

  @IsNotEmpty({ message: 'SKU is required.' })
  @IsString({ message: 'SKU must be a string.' })
  sku: string;

  @IsOptional()
  @IsUrl({}, { message: 'Picture must be a valid URL.' })
  picture?: string;

  @Type(() => Number)
  @IsNumber({}, { message: 'Price must be a numeric value.' })
  @Min(0, { message: 'Price cannot be negative.' })
  price: number;
}
