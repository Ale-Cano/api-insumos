// src/insumos/insumos.controller.ts
import { Controller, Get, Post, Body, Patch, Param, Delete, Query, ValidationPipe, UsePipes } from '@nestjs/common';
import { InsumosService } from './insumos.service';
import { CrearInsumoDto } from './dto/crear-insumo.dto';
import { ActualizarInsumoDto } from './dto/actualizar-insumo.dto';
import { BuscarInsumosDto } from './dto/buscar-insumos.dto';

@Controller('insumos')
export class InsumosController {
  constructor(private readonly insumosService: InsumosService) {}

  @Post()
  crear(@Body() crearInsumoDto: CrearInsumoDto) {
    return this.insumosService.crear(crearInsumoDto);
  }

  @Post('buscar')
  @UsePipes(new ValidationPipe({ transform: true }))
  buscar(@Body() buscarDto: BuscarInsumosDto) {
    return this.insumosService.buscar(buscarDto);
  }

  @Get()
  @UsePipes(new ValidationPipe({ transform: true }))
  obtenerTodos(@Query() buscarDto: BuscarInsumosDto) {
    return this.insumosService.buscar(buscarDto);
  }

  @Get('stock-bajo')
  obtenerStockBajo() {
    return this.insumosService.verificarStockBajo();
  }

  @Get(':id')
  obtenerPorId(@Param('id') id: string) {
    return this.insumosService.buscarPorId(+id);
  }

  @Patch(':id')
  actualizar(@Param('id') id: string, @Body() actualizarInsumoDto: ActualizarInsumoDto) {
    return this.insumosService.actualizar(+id, actualizarInsumoDto);
  }

  @Delete(':id')
  eliminar(@Param('id') id: string) {
    return this.insumosService.eliminar(+id);
  }
}