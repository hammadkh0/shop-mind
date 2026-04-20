import { Injectable } from '@nestjs/common';

import { OkStatus } from '../common/ok-status';

@Injectable()
export class CartService {
  getOk(): OkStatus {
    return { status: 'ok', module: 'cart' };
  }
}

