import { Controller, Get } from '@nestjs/common';

import { OkStatus } from '../common/ok-status';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getRoot(): OkStatus {
    return this.appService.getOk();
  }
}

