import {
  InternalServerErrorException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';

/**
 * Filters and handles Mongoose/MongoDB errors, 
 * specifically the unique key duplication error (code 11000).
 * * @param error The captured error object.
 * @param entityName The name of the entity (e.g., 'Product', 'User') for the error message.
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
  if (error.status === 400) {
    throw new BadRequestException(error.message);
  }
  throw new InternalServerErrorException(`Database error: ${error.message}`);
};
