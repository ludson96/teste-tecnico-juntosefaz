import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsUUID } from 'class-validator';

export class AddToCartDto {
  @ApiProperty({ example: 'uuid-do-produto', description: 'ID do produto digital a ser adicionado' })
  @IsUUID('4', { message: 'O ID do produto deve ser um UUID válido' })
  @IsNotEmpty({ message: 'O ID do produto é obrigatório' })
  productId: string;
}
