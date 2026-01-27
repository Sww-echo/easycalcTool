import { ReactNode } from 'react';

interface PageLayoutProps {
  children: ReactNode;
  maxWidth?: 'default' | 'wide' | 'narrow' | 'full';
  className?: string;
}

export default function PageLayout({ 
  children, 
  maxWidth = 'default',
  className = ''
}: PageLayoutProps) {
  const maxWidthClasses = {
    default: 'max-w-7xl', 
    wide: 'max-w-[1600px]',
    narrow: 'max-w-3xl',
    full: 'max-w-full',
  };

  return (
    <div className={`w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 ${maxWidthClasses[maxWidth]} ${className}`}>
      {children}
    </div>
  );
}
