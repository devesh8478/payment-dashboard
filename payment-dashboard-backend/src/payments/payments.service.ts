import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Payment, PaymentDocument } from './payment.schema';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectModel(Payment.name) private paymentModel: Model<PaymentDocument>,
  ) {}

  // 1. Create a new payment
  async create(paymentData: Partial<Payment>): Promise<Payment> {
    const created = new this.paymentModel(paymentData);
    return created.save();
  }

  // 2. Get all payments (with optional filters)
  async findAll(query: any): Promise<Payment[]> {
    return this.paymentModel.find(query).sort({ createdAt: -1 }).exec();
  }

  // 3. Get a single payment by ID
  async findOne(id: string): Promise<Payment | null> {
    return this.paymentModel.findById(id).exec();
  }

  // 4. Get dashboard stats (total count + amount sum)
  async getStats() {
    const totalPayments = await this.paymentModel.countDocuments();
    const totalAmount = await this.paymentModel.aggregate([
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);

    return {
      totalPayments,
      totalAmount: totalAmount[0]?.total || 0,
    };
  }
}
