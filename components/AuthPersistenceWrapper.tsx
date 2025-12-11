"use client";

import { ReactNode } from 'react';
import { useAuthPersistence } from '@/hooks/useAuthPersistence';

interface AuthPersistenceWrapperProps {
  children: ReactNode;
}

export default function AuthPersistenceWrapper({ children }: AuthPersistenceWrapperProps) {
  useAuthPersistence();
  return <>{children}</>;
}