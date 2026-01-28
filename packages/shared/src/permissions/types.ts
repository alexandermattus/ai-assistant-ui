/**
 * User role in the system
 */
export type Role = 'user' | 'developer' | 'manager' | 'admin';

/**
 * Permission identifiers for access control
 */
export type Permission = 
  | 'chat.view' | 'chat.create' | 'chat.delete'
  | 'settings.view' | 'settings.theme.edit' | 'settings.language.edit'
  | 'dashboard.view' | 'dashboard.customize'
  | 'files.view' | 'files.upload' | 'files.delete'
  | 'modules.view' | 'modules.toggle'
  | 'admin.users.view' | 'admin.users.edit' | 'admin.users.delete'
  | 'admin.access.view' | 'admin.access.edit'
  | 'dev.database.view' | 'dev.tools.view';

/**
 * Configuration for role-based permissions
 */
export interface PermissionConfig {
  role: Role;
  permissions: Permission[];
}
