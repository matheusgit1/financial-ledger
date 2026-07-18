
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'orbe-ledger',
      password: 'orbe-ledger',
      database: 'main-ledger',
      entities: [User],
      synchronize: true,
      autoLoadEntities: true,
    }),
    
  ],
})
export class DatabaseModule {}
