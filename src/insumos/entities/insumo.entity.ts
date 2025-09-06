// src/insumos/entities/insumo.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('insumos')
export class Insumo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255, nullable: false })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  precio: number;

  @Column({ type: 'integer', nullable: false, default: 0 })
  cantidad_stock: number;

  @Column({ type: 'integer', nullable: false, default: 0 })
  stock_minimo: number;

  @Column({ type: 'varchar', length: 100, unique: true, nullable: false })
  codigo_barras: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  unidad_medida: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  marca: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  proveedor: string;

  @Column({ type: 'boolean', default: true })
  activo: boolean;

  @CreateDateColumn()
  fecha_creacion: Date;

  @UpdateDateColumn()
  fecha_actualizacion: Date;
}