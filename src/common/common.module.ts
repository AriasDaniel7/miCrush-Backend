import { Global, Module } from '@nestjs/common';
import { PASSWORD_HASHER } from './domain/interfaces/password-hasher.interface';
import { BcryptPasswordHasher } from './infrastructure/security/bcrypt-password-hasher';

@Global()
@Module({
  providers: [
    {
      provide: PASSWORD_HASHER,
      useClass: BcryptPasswordHasher,
    },
  ],
  exports: [PASSWORD_HASHER],
})
export class CommonModule {}
