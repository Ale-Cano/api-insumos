// src/insumos/insumos.repository.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, Between, LessThanOrEqual } from 'typeorm';
import { Insumo } from './entities/insumo.entity';
import { BuscarInsumosDto } from './dto/buscar-insumos.dto';

@Injectable()
export class InsumosRepository {
  constructor(
    @InjectRepository(Insumo)
    private readonly repositorio: Repository<Insumo>,
  ) {}

  async buscarTodos(buscarDto: BuscarInsumosDto): Promise<{ datos: Insumo[]; total: number }> {
    const pagina = buscarDto.pagina || 1;
    const limite = buscarDto.limite || 10;
    const ordenar_por = buscarDto.ordenar_por || 'id';
    const orden = buscarDto.orden || 'ASC';
    const filtros = buscarDto.filtros || {};
    
    const saltar = (pagina - 1) * limite;
    
    const where: any = {};
    
    if (filtros.nombre) where.nombre = Like(`%${filtros.nombre}%`);
    if (filtros.marca) where.marca = Like(`%${filtros.marca}%`);
    if (filtros.proveedor) where.proveedor = Like(`%${filtros.proveedor}%`);
    if (filtros.activo !== undefined) where.activo = filtros.activo;
    
    if (filtros.precio_min !== undefined && filtros.precio_max !== undefined) {
      where.precio = Between(filtros.precio_min, filtros.precio_max);
    }
    
    if (filtros.stock_min !== undefined && filtros.stock_max !== undefined) {
      where.cantidad_stock = Between(filtros.stock_min, filtros.stock_max);
    }
    
    const [datos, total] = await this.repositorio.findAndCount({
      where,
      order: { [ordenar_por]: orden },
      skip: saltar,
      take: limite,
    });
    
    return { datos, total };
  }

  async buscarPorId(id: number): Promise<Insumo | null> {
    return this.repositorio.findOne({ where: { id } });
  }

  async buscarPorCodigoBarras(codigo_barras: string): Promise<Insumo | null> {
    return this.repositorio.findOne({ where: { codigo_barras } });
  }

  async crear(datosInsumo: Partial<Insumo>): Promise<Insumo> {
    const insumo = this.repositorio.create(datosInsumo);
    return this.repositorio.save(insumo);
  }

  async actualizar(id: number, datosInsumo: Partial<Insumo>): Promise<Insumo> {
    await this.repositorio.update(id, datosInsumo);
    const insumoActualizado = await this.buscarPorId(id);
    if (!insumoActualizado) {
      throw new Error(`Insumo con ID ${id} no encontrado después de actualizar`);
    }
    return insumoActualizado;
  }

  async eliminar(id: number): Promise<void> {
    await this.repositorio.delete(id);
  }

  async buscarStockBajo(): Promise<Insumo[]> {
    return this.repositorio.find({
      where: {
        cantidad_stock: LessThanOrEqual(10),
        activo: true,
      },
      order: { cantidad_stock: 'ASC' },
    });
  }
}