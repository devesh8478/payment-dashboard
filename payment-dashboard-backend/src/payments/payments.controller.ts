import {
  Controller,
  Get,
  Post,
  Body,
  Query,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { Payment } from './payment.schema';
import { AuthGuard } from '@nestjs/passport';

@UseGuards(AuthGuard('jwt')) // Protects all routes in this controller
@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  // 1. Add a payment
  @Post()
  create(@Body() paymentData: Partial<Payment>) {
    return this.paymentsService.create(paymentData);
  }

  // 2. Get all payments (with optional filters)
  @Get()
  findAll(@Query() query: any) {
    return this.paymentsService.findAll(query);
  }

  // 3. Get a single payment by MongoDB _id (string)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.paymentsService.findOne(id); // ⛳ no Number()
  }

  // 4. Get dashboard stats (total payments and total amount)
  @Get('/stats/summary')
  getStats() {
    return this.paymentsService.getStats();
  }
}
