import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import * as bcrypt from 'bcryptjs';
import { UserRole } from '../enums/roles.enum';

export type UserDocument = User & Document;
@Schema({
  timestamps: true,
  toJSON: {
    transform: (doc, ret) => {
      const transformedRet: any = ret;
      transformedRet.id = transformedRet._id;
      delete transformedRet._id;
      delete transformedRet.__v;
      delete transformedRet.password;
    },
  },
})
export class User {
  @Prop({
    required: true,
    unique: true,
    index: true,
    lowercase: true,
    trim: true,
  })
  email: string;

  @Prop({ required: true, trim: true, lowercase: true })
  name: string;

  @Prop({ required: true })
  password: string;

  @Prop({
    type: String,
    enum: [UserRole.Admin, UserRole.Client],
    default: UserRole.Client,
  })
  role: UserRole;

  @Prop({ 
    default: true,
    required: true,
   })
  isActive: boolean;
}

export const UserSchema = SchemaFactory.createForClass(User);

UserSchema.pre<UserDocument>('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }

  try {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(this.password, salt);
    this.password = hash;
    next();
  } catch (error) {
    next(error);
  }
});

UserSchema.methods.comparePassword = async function (
  candidatePassword: string,
): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};
