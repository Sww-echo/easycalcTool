import React from 'react';
import Link from 'next/link';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export const Breadcrumb = ({ items, className = '' }: BreadcrumbProps) => {
  return (
    <nav className={`flex flex-wrap items-center gap-2 text-sm text-text-muted ${className}`} aria-label="Breadcrumb">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <div key={item.label} className="flex items-center gap-2">
            {index > 0 && <span className="text-gray-300">/</span>}
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className="font-medium hover:text-text-main transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span className={`font-medium ${isLast ? 'text-text-main' : ''}`}>
                {item.label}
              </span>
            )}
          </div>
        );
      })}
    </nav>
  );
};
