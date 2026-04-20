import { Controller, Get } from '@nestjs/common';

import { OkStatus } from '../common/ok-status';
import { AiService } from './ai.service';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Get()
  getAi(): OkStatus {
    return this.aiService.getOk();
  }
}

