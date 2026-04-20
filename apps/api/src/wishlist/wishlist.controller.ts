import { Controller, Get } from '@nestjs/common';

import { OkStatus } from '../common/ok-status';
import { WishlistService } from './wishlist.service';

@Controller('wishlist')
export class WishlistController {
  constructor(private readonly wishlistService: WishlistService) {}

  @Get()
  getWishlist(): OkStatus {
    return this.wishlistService.getOk();
  }
}

