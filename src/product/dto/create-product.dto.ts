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
import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({
    required: true,
    description: 'Name of the product.',
    example: 'Product Name',
  })
  @IsNotEmpty({ message: 'Product name cannot be empty.' })
  @IsString({ message: 'Name must be a string.' })
  @MinLength(3, { message: 'Name must have at least 3 characters.' })
  name: string;

  @ApiProperty({
    required: true,
    description: 'SKU of the product.',
    example: 'SKU123',
  })
  @IsNotEmpty({ message: 'SKU is required.' })
  @IsString({ message: 'SKU must be a string.' })
  sku: string;

  @ApiProperty({
    required: false,
    description: 'URL of the product picture.',
    example: 'https://example.com/product-picture.jpg',
  })
  @IsOptional()
  @IsUrl({}, { message: 'Picture must be a valid URL.' })
  picture?: string;

  @ApiProperty({
    required: true,
    description: 'Price of the product.',
    example: 9.99,
  })
  @Type(() => Number)
  @IsNumber({}, { message: 'Price must be a numeric value.' })
  @Min(0, { message: 'Price cannot be negative.' })
  price: number;
}
