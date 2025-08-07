'use client';

import { QueryProvider } from './queryProvider';

interface ProviderProps {
  children: React.ReactNode;
}

export const Providers: React.FC<ProviderProps> = ({ children }) => (
  <QueryProvider>{children}</QueryProvider>
);
