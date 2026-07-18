import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([/**entity list */])],
  providers: [
    
  ],
  exports: [TypeOrmModule],
})
export class OrmRepositoryModule {}