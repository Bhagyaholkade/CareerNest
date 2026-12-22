import { SetMetadata } from '@nestjs/common';
import { UserRole } from '../users/entities/user.entity';

export const ROLES_KEY = 'roles';
// Marks a route with the roles allowed to use it
export const Roles = (...roles: UserRole[]) => SetMetadata(ROLES_KEY, roles);