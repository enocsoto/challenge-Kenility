import * as bcrypt from 'bcryptjs';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { User, UserDocument } from './entities/user.schema';
import { handleMongoDuplicateKeyError } from '../common/pipes/utils/error.utils';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
  ) {}

  async findUser(id: string) {
    try {
       const user = await this.userModel.findById(id).exec(); 
        
       if (!user) throw new NotFoundException('User not found');

      return user;
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async createUser(createUserDto: CreateUserDto): Promise<UserDocument>{
    try {
      const { email, password } = createUserDto;
      email.toLowerCase();
      const user = await this.userModel.create({ email, password });
      return user;
    } catch (error) {
      throw handleMongoDuplicateKeyError(error, 'User');
    }
  }

  async revokeUser(id: string): Promise<boolean> {
    try {
      const result = await this.userModel.updateOne(
        { isActive: false },
        { where: { id } },
      );
      if (result.matchedCount === 0) {
        throw new NotFoundException(`User with ID "${id}" not found.`);
      }

      return true;
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async findUserByEmail(email: string): Promise<UserDocument> {
    try {
      const user = await this.userModel
        .findOne({ email: email.toLowerCase() })
        .exec();
      if (!user) throw new NotFoundException('User not found');
      return user;
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async validateUserCredentials(
    email: string,
    pass: string,
  ): Promise<UserDocument | null> {
    const user = await this.findUserByEmail(email);

    const isMatch = await bcrypt.compare(pass, user.password);
    if (!isMatch) return null;
    return user;
  }
}
