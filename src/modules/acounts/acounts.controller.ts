import { Controller } from '@nestjs/common';
import { AcountsService } from './acounts.service';

@Controller()
export class AcountsController {
  constructor(private readonly acountsService: AcountsService) {}
}
