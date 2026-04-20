import { Controller, Get } from '@nestjs/common';

import { OkStatus } from '../common/ok-status';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get()
  getAuth(): OkStatus {
    return this.authService.getOk();
  }
}

