import { Controller, Get } from '@nestjs/common';

import { OkStatus } from '../common/ok-status';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  getProducts(): OkStatus {
    return this.productsService.getOk();
  }
}

