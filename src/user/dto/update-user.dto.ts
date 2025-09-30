import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
import { IsNotEmpty, IsString } from 'class-validator';

export class UpdateUserDto extends PartialType(CreateUserDto) {

  @IsString({ message: 'Id must be a string' })
  @IsNotEmpty({ message: 'Id is required'})
  id: string;
}
