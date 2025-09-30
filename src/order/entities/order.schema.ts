import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { User } from '../../user/entities/user.schema';

export type OrderDocument = Order & Document;

@Schema({ timestamps: true })
export class OrderProduct {
  @Prop({ type: Types.ObjectId, ref: 'Product', required: true })
  product: Types.ObjectId;

  @Prop({ required: true })
  name: string; 

  @Prop({ required: true })
  sku: string; 

  @Prop({ required: true })
  price: number; 

  @Prop({ required: true, default: 1 })
  quantity: number;
}

export const OrderProductSchema = SchemaFactory.createForClass(OrderProduct);

@Schema({ timestamps: true })
export class Order {
  @Prop({ required: true, unique: true })
  identifier: string;

  @Prop({ required: true })
  clientName: string;

  @Prop({ type: Types.ObjectId, ref: User.name, required: true })
  userId: Types.ObjectId;

  @Prop({ type: [OrderProductSchema], default: [] })
  products: OrderProduct[];

  @Prop({ required: true, default: 0 })
  total: number;
}

export const OrderSchema = SchemaFactory.createForClass(Order);
