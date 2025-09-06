// src/insumos/insumos.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InsumosService } from './insumos.service';
import { InsumosController } from './insumos.controller';
import { InsumosRepository } from './insumos.repository';
import { Insumo } from './entities/insumo.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Insumo])],
  controllers: [InsumosController],
  providers: [InsumosService, InsumosRepository],
})
export class InsumosModule {}