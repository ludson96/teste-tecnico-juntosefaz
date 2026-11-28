import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateCategoryDto {
  @ApiProperty({ example: 'E-books', description: 'Nome da categoria' })
  @IsString()
  @IsNotEmpty({ message: 'O nome da categoria é obrigatório' })
  name: string;

  @ApiProperty({ example: 'ebooks', description: 'Identificador único amigável para URL' })
  @IsString()
  @IsNotEmpty({ message: 'O slug é obrigatório' })
  slug: string;

  @ApiProperty({ example: 'Livros digitais sobre tecnologia e design', required: false })
  @IsString()
  @IsOptional()
  description?: string;
}
