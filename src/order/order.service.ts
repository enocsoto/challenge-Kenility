import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { CreateOrderDto, UpdateOrderDto, TotalSalesLastMonth } from './dto';
import { Order, OrderDocument, OrderProduct } from './entities/order.schema';
import { Product, ProductDocument } from '../product/entities/product.schema';
import { OrderItem } from './types/order-item.type';
import { OrderProductType, PriceItemType } from './types/product.type';
import { HighestTotalOrder } from './dto/response/total-sales-last-month.response.dto';
import { handleMongoDuplicateKeyError } from '../common/pipes/utils/error.utils';
import { UserPayload } from '../auth/dto/user-payload.dto';

@Injectable()
export class OrderService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
  ) {}

  private async fetchProductsSnapshot(
    items: OrderItem[],
  ): Promise<OrderProductType[]> {
    const ids = items.map((item) => new Types.ObjectId(item.productId));
    const products: ProductDocument[] = await this.productModel
      .find({ _id: { $in: ids } })
      .lean();

    const map = new Map<string, any>();
    products.forEach((product) => map.set(String(product._id), product));

    const orderProducts = items.map((item) => {
      const product = map.get(item.productId);
      if (!product)
        throw new NotFoundException(`Product ${item.productId} not found`);

      return {
        product: product._id,
        name: product.name,
        sku: product.sku,
        price: product.price,
        quantity: item.quantity,
      };
    });

    return orderProducts;
  }

  private computeTotal(orderProducts: PriceItemType[]): number {
    return orderProducts.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0,
    );
  }

  async create(createDto: CreateOrderDto, user: UserPayload): Promise<Order> {
    if (!createDto.products || !createDto.products.length)
      throw new BadRequestException('Order must contain at least one product');

    try {
      const existingOrder = await this.orderModel.findOne({
        identifier: createDto.identifier,
      });

      if (existingOrder) throw new BadRequestException('Order already exists');

      const items: OrderItem[] = createDto.products.map((product) => ({
        productId: product.productId,
        quantity: product.quantity,
      }));

      const orderProducts = await this.fetchProductsSnapshot(items);

      const total = this.computeTotal(orderProducts);

      const created: OrderDocument = new this.orderModel({
        identifier: createDto.identifier,
        clientName: user.name,
        products: orderProducts,
        total,
        userId: user.id,
      });

      return created.save();
    } catch (error) {
      throw handleMongoDuplicateKeyError(error, 'Order');
    }
  }

  async findById(id: string): Promise<OrderDocument> {
    try {
      const doc: OrderDocument | null = await this.orderModel
        .findOne({ identifier: id })
        .populate('products.product')
        .exec();

      if (!doc) throw new NotFoundException('Order not found');

      return doc;
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  async update(
    id: string,
    updateDto: UpdateOrderDto,
    user: UserPayload,
  ): Promise<OrderDocument> {
    try {
      const order: OrderDocument = await this.findById(id);

      if (!order) throw new NotFoundException('Order not found');
      if (!order.userId) {
        order.userId = new Types.ObjectId(user?.id);
      }
      if (updateDto.clientName) order.clientName = updateDto.clientName;

      if (updateDto.products && updateDto.products.length > 0) {
        const items = updateDto.products.map((product) => ({
          productId: product.productId,
          quantity: product.quantity,
        }));
        const orderProducts: OrderProduct[] =
          await this.fetchProductsSnapshot(items);
        order.products = orderProducts;
        order.total = this.computeTotal(orderProducts);
      }

      return order.save();
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  async getTotalSalesLastMonth(): Promise<TotalSalesLastMonth> {
    try {
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      const res = await this.orderModel.aggregate([
        { $match: { createdAt: { $gte: thirtyDaysAgo } } },
        { $group: { _id: null, totalSold: { $sum: '$total' } } },
      ]);

      const totalSold: TotalSalesLastMonth = res[0]?.totalSold ?? 0;
      return totalSold;
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  async getHighestTotalOrder(): Promise<HighestTotalOrder> {
    try {
      const res = await this.orderModel
        .findOne()
        .sort({ total: -1 })
        .limit(1)
        .lean();
      if (!res) throw new NotFoundException('No orders found');
      return res;
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }
}
