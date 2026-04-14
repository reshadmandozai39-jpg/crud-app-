import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { UserService } from './user.service';
import { User } from './dto/user.entity';

@Controller('user')
export class UserController {
  constructor(private readonly UserService: UserService) {}

  @Post('signup')
  create(@Body() data: Partial<User>) {
    return this.UserService.createUser(data);
  }

  @Get()
  findAll() {
    return this.UserService.findAll();
  }

  @Put(':id')
  updata(@Param('id') id: string, @Body() data: Partial<User>) {
    return this.UserService.updateUser(+id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.UserService.deleteUser(id);
  }
}
