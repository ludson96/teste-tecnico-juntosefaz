import { Module } from '@nestjs/common';
import { PrismaUserRepository } from './infrastructure/repositories/prisma-user.repository';
import { USER_REPOSITORY_TOKEN } from './domain/repositories/user.repository.interface';
import { RegisterUserUseCase } from './application/use-cases/register-user.use-case';
import { AuthenticateUserUseCase } from './application/use-cases/authenticate-user.use-case';
import { GetUserProfileUseCase } from './application/use-cases/get-user-profile.use-case';

@Module({
  providers: [
    PrismaUserRepository,
    {
      provide: USER_REPOSITORY_TOKEN,
      useExisting: PrismaUserRepository,
    },
    {
      provide: RegisterUserUseCase,
      useFactory: (repo) => new RegisterUserUseCase(repo),
      inject: [USER_REPOSITORY_TOKEN],
    },
    {
      provide: AuthenticateUserUseCase,
      useFactory: (repo) => new AuthenticateUserUseCase(repo),
      inject: [USER_REPOSITORY_TOKEN],
    },
    {
      provide: GetUserProfileUseCase,
      useFactory: (repo) => new GetUserProfileUseCase(repo),
      inject: [USER_REPOSITORY_TOKEN],
    },
  ],
  exports: [
    USER_REPOSITORY_TOKEN,
    RegisterUserUseCase,
    AuthenticateUserUseCase,
    GetUserProfileUseCase,
  ],
})
export class UsersModule {}
