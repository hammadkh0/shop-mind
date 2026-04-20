import { Injectable } from '@nestjs/common';

import { OkStatus } from '../common/ok-status';

@Injectable()
export class ProductsService {
  getOk(): OkStatus {
    return { status: 'ok', module: 'products' };
  }
}

