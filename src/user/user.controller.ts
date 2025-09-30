//#region imports
import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from './enums/roles.enum';
import { IsMongoIdPipe } from '../common/pipes/mongo-id.pipe';
//#endregion
@ApiTags('User')
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get(':id')
  @Roles(UserRole.Admin)
  @ApiOperation({ summary: 'Retrieves a user by ID (Admin access required).' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'User profile retrieved.',
  })
  @ApiResponse({ status: HttpStatus.FORBIDDEN, description: 'Access denied.' })
  findUser(@Param('id', IsMongoIdPipe) id: string) {
    return this.userService.findUser(id);
  }

  @Post()
  @ApiBearerAuth('access-token')
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'User successfully created.',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized.',
  })
  @Roles(UserRole.Admin)
  @ApiOperation({ summary: 'Retrieves all users (Admin access required).' })
  create(@Body() createAuthDto: CreateUserDto) {
    return this.userService.createUser(createAuthDto);
  }
  @Patch(':id')
  @Roles(UserRole.Admin)
  @ApiOperation({
    summary: 'Revokes/Deactivates a user (Admin access required).',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'User successfully revoked/deactivated.',
  })
  @ApiResponse({
    status: HttpStatus.FORBIDDEN,
    description: 'Requires Admin role.',
  })
  revokeUser(@Param('id', IsMongoIdPipe) id: string) {
    return this.userService.revokeUser(id);
  }
  @Get()
  @Roles(UserRole.Admin)
  @ApiOperation({ summary: 'Retrieves all users (Admin access required).' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Users retrieved.',
  })
  findAllUsers() {
    return this.userService.findAllUsers();
  }
}
