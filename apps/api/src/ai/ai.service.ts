import { Injectable } from '@nestjs/common';

import { OkStatus } from '../common/ok-status';

@Injectable()
export class AiService {
  getOk(): OkStatus {
    return { status: 'ok', module: 'ai' };
  }
}

