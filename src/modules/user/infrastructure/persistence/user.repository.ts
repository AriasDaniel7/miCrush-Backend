import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '@user/domain/entities/user.entity';
import { IUserRepository } from '@user/domain/repositories/user.repository';
import { UserSchema } from './user.schema';
import { Repository } from 'typeorm';

@Injectable()
export class UserRepository implements IUserRepository {
  constructor(
    @InjectRepository(UserSchema)
    private readonly userRepository: Repository<UserSchema>,
  ) {}
  async findAll(): Promise<User[]> {
    const users = await this.userRepository.find();
    return users.map((userSchema) => this.toDomain(userSchema));
  }

  async create(user: User): Promise<User> {
    const newUser = this.userRepository.create({
      email: user.email,
      name: user.name ?? undefined,
      password: user.password,
    });
    return this.toDomain(await this.userRepository.save(newUser));
  }

  async findByEmail(email: string): Promise<User | null> {
    const userSchema = await this.userRepository.findOneBy({ email });
    return userSchema ? this.toDomain(userSchema) : null;
  }

  private toDomain(userSchema: UserSchema): User {
    return new User(
      userSchema.id,
      userSchema.email,
      userSchema.name,
      userSchema.password,
      userSchema.createdAt,
      userSchema.updatedAt,
    );
  }
}
