import { PartialType } from '@nestjs/mapped-types';
import { CrearInsumoDto } from './crear-insumo.dto';
import { IsNumber, Min, IsOptional, ValidateIf } from 'class-validator';

export class ActualizarInsumoDto extends PartialType(CrearInsumoDto) {
  @IsNumber()
  @Min(0)
  @IsOptional()
  @ValidateIf((o) => o.cantidad_stock !== undefined)
  cantidad_stock?: number;

  @IsNumber()
  @Min(0)
  @IsOptional()
  @ValidateIf((o) => o.stock_minimo !== undefined)
  stock_minimo?: number;
}