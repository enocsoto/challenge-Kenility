import { IsOptional, IsString, IsInt, Min, IsIn } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class ProductQueryDto {
  @ApiProperty({
    required: false,
    default: 1,
    description: 'Page number for pagination.',
  })
  @Type(() => Number)
  @IsInt({ message: 'Page must be an integer.' })
  @Min(1, { message: 'Page must be greater than or equal to 1.' })
  @IsOptional()
  page?: number = 1;

  @ApiProperty({
    required: false,
    default: 10,
    description: 'Number of items per page.',
  })
  @Type(() => Number)
  @IsInt({ message: 'Limit must be an integer.' })
  @Min(1, { message: 'Limit must be greater than or equal to 1.' })
  @IsOptional()
  limit?: number = 10;

  @ApiProperty({
    required: false,
    default: 'name',
    description: 'Field to sort by.',
    enum: ['name', 'sku', 'price', '-name', '-sku', '-price'],
  })
  @IsString({ message: 'Sort field must be a string.' })
  @IsIn(['name', 'sku', 'price', '-name', '-sku', '-price'], {
    message:
      'The sort field must be one of: name, sku, price, or their descending version (-field).',
  })
  @IsOptional()
  sort?: string = 'name';

  @ApiProperty({
    required: false,
    description: 'Name for search criteria.',
  })
  @IsString({ message: 'Name must be a string for search criteria.' })
  @IsOptional()
  name?: string;

  @ApiProperty({
    required: false,
    description: 'SKU for exact match search.',
  })
  @IsString({ message: 'SKU must be a string for exact match search.' })
  @IsOptional()
  skuExact?: string;
}
