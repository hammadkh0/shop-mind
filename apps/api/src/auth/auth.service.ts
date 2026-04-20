import { Injectable } from '@nestjs/common';

import { OkStatus } from '../common/ok-status';

@Injectable()
export class AuthService {
  getOk(): OkStatus {
    return { status: 'ok', module: 'auth' };
  }
}

