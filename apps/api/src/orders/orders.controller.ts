import { Controller, Get } from '@nestjs/common';

import { OkStatus } from '../common/ok-status';
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  getOrders(): OkStatus {
    return this.ordersService.getOk();
  }
}

