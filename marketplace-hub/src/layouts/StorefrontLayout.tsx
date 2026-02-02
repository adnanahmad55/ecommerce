import { ReactNode } from 'react';
import { StorefrontHeader } from '@/components/storefront/StorefrontHeader';

interface StorefrontLayoutProps {
  children: ReactNode;
}

export const StorefrontLayout = ({ children }: StorefrontLayoutProps) => {
  return (
    <div className="min-h-screen bg-background">
      <StorefrontHeader />
      <main>{children}</main>
    </div>
  );
};
