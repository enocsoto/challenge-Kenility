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
   * Valida si el valor proporcionado es un ObjectId válido de MongoDB.
   * @param value El ID de cadena a validar.
   * @param metadata Metadatos del argumento.
   * @returns El ID si es válido.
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
