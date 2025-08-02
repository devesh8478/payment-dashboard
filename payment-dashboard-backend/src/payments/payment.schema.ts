// src/payments/payment.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PaymentDocument = Payment & Document;

@Schema({ timestamps: true })
export class Payment {
  @Prop({ required: true })
  amount: number;

  @Prop({ required: true })
  userId: string;

  @Prop({ required: true })
  method: string;

  @Prop()
  status: string;
  @Prop({ default: Date.now })
createdAt: Date;

}

export const PaymentSchema = SchemaFactory.createForClass(Payment);
