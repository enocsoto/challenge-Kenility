import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateProductDto } from './dto/create-product.dto';
import { ProductQueryDto } from './dto/product-query.dto';
import { Product, ProductDocument } from './entities/product.schema';
import { handleMongoDuplicateKeyError } from '../common/pipes/utils/error.utils';

@Injectable()
export class ProductService {
  constructor(
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
  ) {}

  async create(createProductDto: CreateProductDto): Promise<ProductDocument> {
    try {
      const createdProduct = await this.productModel.create(createProductDto);
      return createdProduct.save();
    } catch (error) {
      throw handleMongoDuplicateKeyError(error, 'Product');
    }
  }

  async findOne(id: string): Promise<ProductDocument> {
    try {
      const product = await this.productModel.findById(id).exec();

      if (!product)
        throw new NotFoundException(`Product with ID "${id}" not found.`);

      return product;
    } catch (error) {
      throw new InternalServerErrorException(
        `Error during product retrieval: ${error.message}`,
      );
    }
  }

  async findAndFilter(
    queryDto: ProductQueryDto,
  ): Promise<{ products: ProductDocument[]; total: number }> {
    const { page = 1, limit = 10, sort, name, skuExact } = queryDto;

    const filter: any = {};

    if (skuExact) filter.sku = skuExact;

    if (name) filter.name = { $regex: name, $options: 'i' };

    const sortObject: any = {};

    if (sort) {
      const direction = sort.startsWith('-') ? -1 : 1;
      const field = sort.startsWith('-') ? sort.substring(1) : sort;
      sortObject[field] = direction;
    } else {
      sortObject.name = 1;
    }

    try {
      const [products, total] = await Promise.all([
        this.productModel
          .find(filter)
          .sort(sortObject)
          .skip((page - 1) * limit)
          .limit(limit)
          .exec(),

        this.productModel.countDocuments(filter).exec(),
      ]);

      return { products, total };
    } catch (error) {
      throw new InternalServerErrorException(
        `Error during product filtering: ${error.message}`,
      );
    }
  }
  async findProductsByIds(ids: string[]): Promise<ProductDocument[]> {
    try {
      const products = await this.productModel
        .find({ _id: { $in: ids } })
        .exec();
      return products;
    } catch (error) {
      throw new InternalServerErrorException(
        `Error during batch product retrieval: ${error.message}`,
      );
    }
  }
}
