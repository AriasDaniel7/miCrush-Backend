import { ConflictException, Inject, Injectable } from '@nestjs/common';
import {
  USER_REPOSITORY,
  type IUserRepository,
} from '@user/domain/repositories/user.repository';
import { CreateUserDto } from '../dto/create-user.dto';
import { User } from '@user/domain/entities/user.entity';
import {
  type IPasswordHasher,
  PASSWORD_HASHER,
} from '@common/domain/interfaces/password-hasher.interface';

@Injectable()
export class CreateUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
    @Inject(PASSWORD_HASHER)
    private readonly passwordHasher: IPasswordHasher,
  ) {}

  async execute(createUserDto: CreateUserDto) {
    const existingUser = await this.userRepository.findByEmail(
      createUserDto.email,
    );

    if (existingUser) {
      throw new ConflictException('Email already in use');
    }

    const hashedPassword = await this.passwordHasher.hash(
      createUserDto.password,
    );

    const user = new User(
      null,
      createUserDto.email,
      createUserDto.name || null,
      hashedPassword,
      new Date(),
      new Date(),
    );

    return this.userRepository.create(user);
  }
}
