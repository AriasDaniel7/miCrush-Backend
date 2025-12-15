import { Injectable } from '@nestjs/common';
import { IPasswordHasher } from '../../domain/interfaces/password-hasher.interface';
import { compare, hash } from 'bcrypt';

@Injectable()
export class BcryptPasswordHasher implements IPasswordHasher {
  private readonly saltRounds = 10;

  hash(password: string): Promise<string> {
    return hash(password, this.saltRounds);
  }

  compare(password: string, hashedPassword: string): Promise<boolean> {
    return compare(password, hashedPassword);
  }
}
