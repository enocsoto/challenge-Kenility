import { IsOptional, IsString, IsInt, Min, IsIn } from 'class-validator';
import { Type } from 'class-transformer';

export class ProductQueryDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  page?: number = 1;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  limit?: number = 10;

  @IsString()
  @IsIn(['name', 'sku', 'price', '-name', '-sku', '-price'], {
    message:
      'El campo de ordenamiento debe ser name, sku, price, o su versión descendente (-campo).',
  })
  @IsOptional()
  sort?: string = 'name';

  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  skuExact?: string;
}
