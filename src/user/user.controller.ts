import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get(':id')
  findUser(@Param('id', ParseUUIDPipe) id: string) {
    return this.userService.findUser(id);
  }

  @Post()
  create(@Body() createAuthDto: CreateUserDto) {
    return this.userService.createUser(createAuthDto);
  }
  @Patch(':id')
  revokeUser(@Param('id', ParseUUIDPipe) id: string) {
    return this.userService.revokeUser(id);
  }
}
