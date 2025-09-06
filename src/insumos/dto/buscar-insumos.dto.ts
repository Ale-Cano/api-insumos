import { 
  IsOptional, 
  IsString, 
  IsNumber, 
  Min, 
  IsIn, 
  IsObject, 
  ValidateNested,
  IsBoolean  // ← AGREGAR ESTO
} from 'class-validator';
import { Type } from 'class-transformer';

class FiltrosInsumos {
  @IsOptional()
  @IsString()
  nombre?: string;

  @IsOptional()
  @IsString()
  marca?: string;

  @IsOptional()
  @IsString()
  proveedor?: string;

  @IsOptional()
  @IsNumber()
  precio_min?: number;

  @IsOptional()
  @IsNumber()
  precio_max?: number;

  @IsOptional()
  @IsNumber()
  stock_min?: number;

  @IsOptional()
  @IsNumber()
  stock_max?: number;

  @IsOptional()
  @IsBoolean()  // ← Ahora funciona
  activo?: boolean;
}

export class BuscarInsumosDto {
  @IsOptional()
  @IsNumber()
  @Min(1)
  pagina?: number = 1;

  @IsOptional()
  @IsNumber()
  @Min(1)
  limite?: number = 10;

  @IsOptional()
  @IsString()
  ordenar_por?: string = 'id';

  @IsOptional()
  @IsString()
  @IsIn(['ASC', 'DESC'])
  orden?: 'ASC' | 'DESC' = 'ASC';

  @IsOptional()
  @IsObject()
  @ValidateNested()
  @Type(() => FiltrosInsumos)
  filtros?: FiltrosInsumos;
}