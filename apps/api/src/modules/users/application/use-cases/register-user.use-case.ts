import { ConflictException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { User, UserRole } from '../../domain/entities/user.entity';
import { UserRepository } from '../../domain/repositories/user.repository.interface';

export interface RegisterUserInput {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
}

export interface UserOutputDto {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: Date;
}

export class RegisterUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(input: RegisterUserInput): Promise<UserOutputDto> {
    const existing = await this.userRepository.findByEmail(input.email);
    if (existing) {
      throw new ConflictException('Já existe um usuário cadastrado com este e-mail');
    }

    const passwordHash = await bcrypt.hash(input.password, 10);

    const user = User.create({
      name: input.name,
      email: input.email,
      passwordHash,
      role: input.role || UserRole.CUSTOMER,
    });

    const saved = await this.userRepository.create(user);

    return {
      id: saved.id,
      name: saved.name,
      email: saved.email,
      role: saved.role,
      createdAt: saved.createdAt,
    };
  }
}
