import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { CreateOrderDto } from './dto/create-order.dto';
import { Order, OrderDocument, OrderItem } from './entities/order.schema';
import { ProductService } from 'src/product/product.service';
import { ProductDocument } from 'src/product/entities/product.schema';
import { UpdateOrderDto } from './dto';

@Injectable()
export class OrderService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
    private readonly productsService: ProductService,
  ) {}

  private generateUniqueIdentifier(): string {
    return `ORD-${Date.now()}-${Math.floor(Math.random() * 900) + 100}`;
  }

  async create(createOrderDto: CreateOrderDto): Promise<OrderDocument> {
    const productIds = createOrderDto.products.map((p) => p.productId);

    // Obtener todos los productos necesarios
    const products: ProductDocument[] =
      await this.productsService.findProductsByIds(productIds);

    if (products.length !== productIds.length) {
      throw new BadRequestException(
        'One or more products specified in the order do not exist.',
      );
    }

    const productMap = new Map(products.map((p) => [p.id.toString(), p]));
    let total = 0;
    const orderItems: OrderItem[] = [];

    for (const item of createOrderDto.products) {
      const product: ProductDocument | undefined = productMap.get(
        item.productId,
      );
      if (!product) {
        throw new BadRequestException(
          `Product with ID "${item.productId}" does not exist.`,
        );
      }

      const priceAtOrder = product.price;
      const itemTotal = priceAtOrder * item.quantity;
      total += itemTotal;

      orderItems.push({
        productId: new Types.ObjectId(item.productId),
        name: product.name,
        sku: product.sku,
        priceAtOrder: priceAtOrder,
        quantity: item.quantity,
      } as OrderItem);
    }

    try {
      const createdOrder = new this.orderModel({
        identifier: this.generateUniqueIdentifier(),
        clientName: createOrderDto.clientName,
        total: total,
        products: orderItems,
      });

      return createdOrder.save();
    } catch (error) {
      throw new InternalServerErrorException(
        `Error creating order: ${error.message}`,
      );
    }
  }

  async findOne(id: string): Promise<OrderDocument> {
    const order = await this.orderModel.findById(id).exec();

    if (!order) {
      throw new NotFoundException(`Order with ID "${id}" not found.`);
    }
    return order;
  }

  async update(
    id: string,
    updateOrderDto: UpdateOrderDto,
  ): Promise<OrderDocument> {
    const updatedOrder = await this.orderModel
      .findByIdAndUpdate(id, updateOrderDto, { new: true })
      .exec();

    if (!updatedOrder) {
      throw new NotFoundException(`Order with ID "${id}" not found.`);
    }
    return updatedOrder;
  }

  async getTotalSalesLastMonth(): Promise<{ totalSales: number }> {
    const oneMonthAgo = new Date();
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);

    try {
      const result = await this.orderModel
        .aggregate([
          {
            $match: {
              createdAt: { $gte: oneMonthAgo },
            },
          },
          {
            $group: {
              _id: null,
              totalSales: { $sum: '$total' },
            },
          },
          {
            $project: {
              _id: 0,
              totalSales: 1,
            },
          },
        ])
        .exec();

      return { totalSales: result.length > 0 ? result[0].totalSales : 0 };
    } catch (error) {
      throw new InternalServerErrorException(
        `Error generating sales report: ${error.message}`,
      );
    }
  }

  async getHighestTotalOrder(): Promise<OrderDocument> {
    try {
      const result = await this.orderModel
        .aggregate([
          {
            $sort: { total: -1 },
          },
          {
            $limit: 1,
          },
        ])
        .exec();

      if (result.length === 0) throw new NotFoundException('No orders found.');

      return this.orderModel.hydrate(result[0]);
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException(
        `Error finding highest order: ${error.message}`,
      );
    }
  }
}
