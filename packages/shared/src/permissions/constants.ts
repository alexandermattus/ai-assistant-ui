import { Role, Permission } from './types';

/**
 * Role-based permission mapping
 * Each role inherits permissions from lower roles
 */
export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  user: [
    'chat.view', 'chat.create', 'chat.delete',
    'settings.view', 'settings.theme.edit', 'settings.language.edit',
    'dashboard.view',
    'files.view', 'files.upload', 'files.delete',
    'modules.view',
  ],
  developer: [
    // All user permissions +
    'chat.view', 'chat.create', 'chat.delete',
    'settings.view', 'settings.theme.edit', 'settings.language.edit',
    'dashboard.view',
    'files.view', 'files.upload', 'files.delete',
    'modules.view',
    // Developer-specific
    'dashboard.customize',
    'modules.toggle',
    'dev.database.view',
    'dev.tools.view',
  ],
  manager: [
    // All developer permissions +
    'chat.view', 'chat.create', 'chat.delete',
    'settings.view', 'settings.theme.edit', 'settings.language.edit',
    'dashboard.view',
    'files.view', 'files.upload', 'files.delete',
    'modules.view',
    'dashboard.customize',
    'modules.toggle',
    'dev.database.view',
    'dev.tools.view',
    // Manager-specific
    'admin.users.view',
    'admin.users.edit',
  ],
  admin: [
    // All manager permissions +
    'chat.view', 'chat.create', 'chat.delete',
    'settings.view', 'settings.theme.edit', 'settings.language.edit',
    'dashboard.view',
    'files.view', 'files.upload', 'files.delete',
    'modules.view',
    'dashboard.customize',
    'modules.toggle',
    'dev.database.view',
    'dev.tools.view',
    'admin.users.view',
    'admin.users.edit',
    // Admin-specific
    'admin.users.delete',
    'admin.access.view',
    'admin.access.edit',
  ],
};

/**
 * Check if a role has a specific permission
 * @param role - The user's role
 * @param permission - The permission to check
 * @returns true if the role has the permission
 */
export function hasPermission(role: Role, permission: Permission): boolean {
  const permissions = ROLE_PERMISSIONS[role] || [];
  return permissions.includes(permission);
}
