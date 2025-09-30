import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types, Schema as MongooseSchema } from 'mongoose';
import { Product } from '../../product/entities/product.schema';

export type OrderDocument = Order & Document;

@Schema({ _id: false })
export class OrderItem {
  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: Product.name,
    required: true,
  })
  productId: Types.ObjectId;

  @Prop({ required: true, min: 1 })
  quantity: number;

  @Prop({ required: true, min: 0 })
  priceAtOrder: number;
}

const OrderItemSchema = SchemaFactory.createForClass(OrderItem);

@Schema({ timestamps: true })
export class Order {
  @Prop({ required: true, unique: true, index: true })
  identifier: string;

  @Prop({ required: true, trim: true })
  clientName: string;

  @Prop({ required: true, min: 0 })
  total: number;

  @Prop({ type: [OrderItemSchema], required: true })
  products: OrderItem[];
}

export const OrderSchema = SchemaFactory.createForClass(Order);
