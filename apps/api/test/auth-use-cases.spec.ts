import { describe, it, expect, beforeEach } from 'vitest';
import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { User, UserRole } from '../src/modules/users/domain/entities/user.entity';
import { UserRepository } from '../src/modules/users/domain/repositories/user.repository.interface';
import { RegisterUserUseCase } from '../src/modules/users/application/use-cases/register-user.use-case';
import { AuthenticateUserUseCase } from '../src/modules/users/application/use-cases/authenticate-user.use-case';

// In-Memory Repository para testes unitários puros sem dependência de banco de dados
class InMemoryUserRepository implements UserRepository {
  private users: User[] = [];

  async create(user: User): Promise<User> {
    this.users.push(user);
    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.users.find((u) => u.email === email) || null;
  }

  async findById(id: string): Promise<User | null> {
    return this.users.find((u) => u.id === id) || null;
  }
}

describe('Users & Auth Use Cases (Clean Architecture / DDD)', () => {
  let userRepo: InMemoryUserRepository;
  let registerUseCase: RegisterUserUseCase;
  let authenticateUseCase: AuthenticateUserUseCase;

  beforeEach(() => {
    userRepo = new InMemoryUserRepository();
    registerUseCase = new RegisterUserUseCase(userRepo);
    authenticateUseCase = new AuthenticateUserUseCase(userRepo);
  });

  it('deve cadastrar um novo usuário com senha criptografada', async () => {
    const output = await registerUseCase.execute({
      name: 'Maria Souza',
      email: 'maria@email.com',
      password: 'SenhaForte123',
    });

    expect(output).toBeDefined();
    expect(output.id).toBeDefined();
    expect(output.name).toBe('Maria Souza');
    expect(output.email).toBe('maria@email.com');
    expect(output.role).toBe(UserRole.CUSTOMER);

    const saved = await userRepo.findByEmail('maria@email.com');
    expect(saved).not.toBeNull();
    expect(saved?.passwordHash).not.toBe('SenhaForte123'); // Verifica que o hash foi aplicado
  });

  it('deve lançar ConflictException ao tentar registrar e-mail duplicado', async () => {
    await registerUseCase.execute({
      name: 'Maria Souza',
      email: 'maria@email.com',
      password: 'SenhaForte123',
    });

    await expect(
      registerUseCase.execute({
        name: 'Outra Maria',
        email: 'maria@email.com',
        password: 'OutraSenha123',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('deve autenticar usuário cadastrado com credenciais corretas', async () => {
    await registerUseCase.execute({
      name: 'Carlos Lima',
      email: 'carlos@email.com',
      password: 'SenhaValida123',
    });

    const result = await authenticateUseCase.execute({
      email: 'carlos@email.com',
      password: 'SenhaValida123',
    });

    expect(result).toBeDefined();
    expect(result.email).toBe('carlos@email.com');
    expect(result.name).toBe('Carlos Lima');
  });

  it('deve falhar autenticação com senha incorreta', async () => {
    await registerUseCase.execute({
      name: 'Carlos Lima',
      email: 'carlos@email.com',
      password: 'SenhaValida123',
    });

    await expect(
      authenticateUseCase.execute({
        email: 'carlos@email.com',
        password: 'SenhaIncorreta',
      }),
    ).rejects.toThrow(UnauthorizedException);
  });
});
