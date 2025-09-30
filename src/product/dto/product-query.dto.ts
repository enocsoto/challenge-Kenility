import { IsOptional, IsString, IsInt, Min, IsIn } from 'class-validator';
import { Type } from 'class-transformer';

export class ProductQueryDto {
  @Type(() => Number)
  @IsInt({ message: 'Page must be an integer.' })
  @Min(1, { message: 'Page must be greater than or equal to 1.' })
  @IsOptional()
  page?: number = 1;

  @Type(() => Number)
  @IsInt({ message: 'Limit must be an integer.' })
  @Min(1, { message: 'Limit must be greater than or equal to 1.' })
  @IsOptional()
  limit?: number = 10;

  @IsString({ message: 'Sort field must be a string.' })
  @IsIn(['name', 'sku', 'price', '-name', '-sku', '-price'], {
    message:
      'The sort field must be one of: name, sku, price, or their descending version (-field).',
  })
  @IsOptional()
  sort?: string = 'name';

  @IsString({ message: 'Name must be a string for search criteria.' })
  @IsOptional()
  name?: string;

  @IsString({ message: 'SKU must be a string for exact match search.' })
  @IsOptional()
  skuExact?: string;
}
