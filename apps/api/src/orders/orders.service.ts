import { Injectable } from '@nestjs/common';

import { OkStatus } from '../common/ok-status';

@Injectable()
export class OrdersService {
  getOk(): OkStatus {
    return { status: 'ok', module: 'orders' };
  }
}

