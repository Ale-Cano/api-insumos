// src/insumos/dto/crear-insumo.dto.ts
import { IsString, IsNotEmpty, IsNumber, Min, IsPositive, IsOptional, IsBoolean } from 'class-validator';

export class CrearInsumoDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsString()
  @IsOptional()
  descripcion?: string;

  @IsNumber()
  @IsPositive()
  precio: number;

  @IsNumber()
  @Min(0)
  cantidad_stock: number;

  @IsNumber()
  @Min(0)
  stock_minimo: number;

  @IsString()
  @IsNotEmpty()
  codigo_barras: string;

  @IsString()
  @IsOptional()
  unidad_medida?: string;

  @IsString()
  @IsOptional()
  marca?: string;

  @IsString()
  @IsOptional()
  proveedor?: string;

  @IsBoolean()
  @IsOptional()
  activo?: boolean;
}