import {
  InternalServerErrorException,
  ConflictException,
} from '@nestjs/common';

/**
 * Filtra y maneja los errores de Mongoose/MongoDB,
 * especialmente el error de duplicidad de clave única (code 11000).
 * * @param error El objeto de error capturado.
 * @param entityName Nombre de la entidad (ej: 'Product', 'User') para el mensaje.
 */
export const handleMongoDuplicateKeyError = (
  error: any,
  entityName: string,
): void => {
  if (error.code === 11000) {
    let duplicatedField = 'unknown field';

    const match = error.message.match(/index:\s*(\w+)_1/);
    if (match && match[1]) {
      duplicatedField = match[1];
    }

    throw new ConflictException(
      `${entityName} already exists with the given ${duplicatedField}.`,
    );
  }

  throw new InternalServerErrorException(`Database error: ${error.message}`);
};
