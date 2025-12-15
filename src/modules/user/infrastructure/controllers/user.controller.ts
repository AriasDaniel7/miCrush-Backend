import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateUserDto } from '@user/application/dto/create-user.dto';
import { CreateUserUseCase } from '@user/application/use-cases/create-user.use-case';
import { FindAllUseCase } from '@user/application/use-cases/find-all.use-case';

@Controller('user')
export class UserController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly findAllUseCase: FindAllUseCase,
  ) {}

  @Post()
  async create(@Body() createUserDto: CreateUserDto) {
    return this.createUserUseCase.execute(createUserDto);
  }

  @Get('all')
  async findAll() {
    return this.findAllUseCase.execute();
  }
}
