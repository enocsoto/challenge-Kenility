import { SetMetadata } from '@nestjs/common';

export const ROLES_KEY = 'roles';

/**
 * Custom decorator for assigning required roles to an endpoint.
 * @param roles Array of strings with the allowed roles (e.g., ['admin', 'manager']).
 */
export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);
