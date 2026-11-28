import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateProductDto {
  @ApiProperty({ example: 'Clean Architecture na Prática (E-book)' })
  @IsString()
  @IsNotEmpty({ message: 'O nome do produto é obrigatório' })
  name: string;

  @ApiProperty({ example: 'clean-architecture-na-pratica' })
  @IsString()
  @IsNotEmpty({ message: 'O slug é obrigatório' })
  slug: string;

  @ApiProperty({ example: 'Guia completo de arquitetura de software para aplicações modernas' })
  @IsString()
  @IsNotEmpty({ message: 'A descrição é obrigatória' })
  description: string;

  @ApiProperty({ example: 4990, description: 'Preço em centavos inteiros (ex: R$ 49,90 = 4990)' })
  @IsInt({ message: 'O preço deve ser um valor inteiro em centavos' })
  @Min(0, { message: 'O preço não pode ser negativo' })
  price: number;

  @ApiProperty({ example: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c' })
  @IsString()
  @IsNotEmpty({ message: 'A URL da imagem de capa é obrigatória' })
  imageUrl: string;

  @ApiProperty({ example: 'ebook-clean-architecture.pdf', description: 'Chave interna segura do arquivo' })
  @IsString()
  @IsNotEmpty({ message: 'O arquivo digital associado é obrigatório' })
  fileKey: string;

  @ApiProperty({ example: 'uuid-da-categoria' })
  @IsString()
  @IsNotEmpty({ message: 'A categoria é obrigatória' })
  categoryId: string;

  @ApiProperty({ example: true, required: false, default: true })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}

export class QueryProductsDto {
  @ApiProperty({ required: false, description: 'Termo de busca textual' })
  @IsString()
  @IsOptional()
  search?: string;

  @ApiProperty({ required: false, description: 'Filtrar por slug da categoria' })
  @IsString()
  @IsOptional()
  categorySlug?: string;

  @ApiProperty({ required: false, default: 1 })
  @Type(() => Number)
  @IsInt()
  @IsOptional()
  page?: number = 1;

  @ApiProperty({ required: false, default: 12 })
  @Type(() => Number)
  @IsInt()
  @IsOptional()
  limit?: number = 12;
}
