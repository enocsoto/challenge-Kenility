import {
  ArgumentMetadata,
  Injectable,
  PipeTransform,
  BadRequestException,
} from '@nestjs/common';
import * as mongoose from 'mongoose';

@Injectable()
export class IsMongoIdPipe implements PipeTransform<string, string> {
  /**
   * Validates if the provided value is a valid MongoDB ObjectId.
   * @param value The string ID to validate.
   * @param metadata Argument metadata.
   * @returns The ID if it is valid.
   */
  transform(value: string, _metadata: ArgumentMetadata): string {
    if (!mongoose.Types.ObjectId.isValid(value)) {
      throw new BadRequestException(
        `Validation failed. The provided ID "${value}" is not a valid MongoID.`,
      );
    }
    return value;
  }
}
