import { PartialType } from '@nestjs/mapped-types';
import { CreateProductDto } from './create-product.dto';
import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateProductDto extends PartialType(CreateProductDto) {
  @ApiProperty({
    required: true,
    description: 'ID of the product to update.',
  })
  @IsNotEmpty({ message: 'Product ID is required.' })
  @IsString({ message: 'Product ID must be a string.' })
  id: string;
}
