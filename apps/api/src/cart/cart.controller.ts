import { Controller, Get } from '@nestjs/common';

import { OkStatus } from '../common/ok-status';
import { CartService } from './cart.service';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  getCart(): OkStatus {
    return this.cartService.getOk();
  }
}

