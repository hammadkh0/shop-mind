import { Injectable } from '@nestjs/common';

import { OkStatus } from '../common/ok-status';

@Injectable()
export class WishlistService {
  getOk(): OkStatus {
    return { status: 'ok', module: 'wishlist' };
  }
}

