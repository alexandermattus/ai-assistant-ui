import { ReactNode } from 'react';

interface ProtectedElementProps {
  permission: string;
  children: ReactNode;
  fallback?: ReactNode;
}

export function ProtectedElement({ 
  permission: _permission, 
  children, 
  fallback = null 
}: ProtectedElementProps) {
  // TODO: Implement permission check from auth store
  const hasPermission = true; // Placeholder
  
  if (!hasPermission) {
    return <>{fallback}</>;
  }
  
  return <>{children}</>;
}
