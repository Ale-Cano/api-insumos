import { Injectable, ConflictException, BadRequestException, NotFoundException } from '@nestjs/common';
import { Insumo } from './entities/insumo.entity';
import { InsumosRepository } from './insumos.repository';
import { CrearInsumoDto } from './dto/crear-insumo.dto';
import { ActualizarInsumoDto } from './dto/actualizar-insumo.dto';
import { BuscarInsumosDto } from './dto/buscar-insumos.dto';

@Injectable()
export class InsumosService {
  constructor(private readonly insumosRepository: InsumosRepository) {}

  async crear(crearInsumoDto: CrearInsumoDto): Promise<Insumo> {
    const insumoExistente = await this.insumosRepository.buscarPorCodigoBarras(crearInsumoDto.codigo_barras);
    if (insumoExistente) {
      throw new ConflictException(`El código de barras ${crearInsumoDto.codigo_barras} ya existe`);
    }

    return this.insumosRepository.crear(crearInsumoDto);
  }

  async buscar(buscarDto: BuscarInsumosDto): Promise<{ 
    datos: Insumo[]; 
    pagina_actual: number; 
    total_paginas: number; 
    total_elementos: number;
  }> {
    // Establecer valores por defecto para evitar undefined
    const pagina = buscarDto.pagina || 1;
    const limite = buscarDto.limite || 10;
    
    const { datos, total } = await this.insumosRepository.buscarTodos(buscarDto);
    const total_paginas = Math.ceil(total / limite);

    return {
      datos,
      pagina_actual: pagina,
      total_paginas,
      total_elementos: total,
    };
  }

  async buscarPorId(id: number): Promise<Insumo> {
    const insumo = await this.insumosRepository.buscarPorId(id);
    if (!insumo) {
      throw new NotFoundException(`Insumo con ID ${id} no encontrado`);
    }
    return insumo;
  }

  async actualizar(id: number, actualizarInsumoDto: ActualizarInsumoDto): Promise<Insumo> {
    const insumoExistente = await this.buscarPorId(id);

    if (actualizarInsumoDto.codigo_barras && actualizarInsumoDto.codigo_barras !== insumoExistente.codigo_barras) {
      const insumoConMismoCodigo = await this.insumosRepository.buscarPorCodigoBarras(actualizarInsumoDto.codigo_barras);
      if (insumoConMismoCodigo) {
        throw new ConflictException(`El código de barras ${actualizarInsumoDto.codigo_barras} ya existe`);
      }
    }

    if (actualizarInsumoDto.cantidad_stock !== undefined && actualizarInsumoDto.cantidad_stock < 0) {
      throw new BadRequestException('La cantidad en stock no puede ser negativa');
    }

    return this.insumosRepository.actualizar(id, actualizarInsumoDto);
  }

  async eliminar(id: number): Promise<void> {
    const insumo = await this.buscarPorId(id);
    
    if (insumo.cantidad_stock > 0) {
      throw new BadRequestException('No se puede eliminar un insumo con stock mayor a cero');
    }

    await this.insumosRepository.eliminar(id);
  }

  async verificarStockBajo(): Promise<Insumo[]> {
    return this.insumosRepository.buscarStockBajo();
  }
}