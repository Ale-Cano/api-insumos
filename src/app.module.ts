import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InsumosModule } from './insumos/insumos.module';
import { Insumo } from './insumos/entities/insumo.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'database.sqlite',
      entities: [Insumo],
      synchronize: true,
      logging: true,
    }),
    InsumosModule,
  ],
})
export class AppModule {}