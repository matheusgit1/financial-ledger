import { Module } from '@nestjs/common';
import { AcountTypesService } from './acount-types.service';
import { AcountTypesController } from './acount-types.controller';

@Module({
  controllers: [AcountTypesController],
  providers: [AcountTypesService],
})
export class AcountTypesModule {}
