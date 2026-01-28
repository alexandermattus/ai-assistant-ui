import React from 'react';
import { useAuthStore } from '../stores/auth-store';
import { hasPermission } from './constants';
import { Permission } from './types';

/**
 * Props for ProtectedElement component
 */
interface ProtectedElementProps {
  /** The required permission to view the children */
  permission: Permission;
  /** Content to render if user has permission */
  children: React.ReactNode;
  /** Content to render if user doesn't have permission */
  fallback?: React.ReactNode;
}

/**
 * Component that conditionally renders children based on user permissions
 * 
 * @example
 * ```tsx
 * <ProtectedElement permission="settings.theme.edit">
 *   <ThemeSelector />
 * </ProtectedElement>
 * ```
 */
export function ProtectedElement({ 
  permission, 
  children, 
  fallback = null 
}: ProtectedElementProps) {
  const { user } = useAuthStore();
  
  if (!user) {
    return <>{fallback}</>;
  }
  
  if (!hasPermission(user.role, permission)) {
    return <>{fallback}</>;
  }
  
  return <>{children}</>;
}
