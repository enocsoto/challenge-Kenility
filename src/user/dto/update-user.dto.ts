import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  @ApiProperty({
    required: false,
    description: 'Email of the user',
    type: String,
  })
  @IsString({ message: 'Email must be a string' })
  @IsOptional({ message: 'Email is optional' })
  email?: string;

  @ApiProperty({
    required: false,
    description: 'Password of the user',
    type: String,
  })
  @IsString({ message: 'Password must be a string' })
  @IsNotEmpty({ message: 'Password is optional' })
  password?: string;
}
