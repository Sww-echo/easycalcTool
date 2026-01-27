'use client';

import Link from 'next/link';
import PageLayout from '@/components/ui/minimal/PageLayout';
import Card from '@/components/ui/minimal/Card';

const tools = [
  {
    name: 'Mortgage Calculator',
    description: 'Calculate monthly payments, total interest, and amortization.',
    href: '/finance/mortgage',
    icon: 'real_estate_agent',
    features: ['Amortization', 'Principal', 'Interest'],
  },
  {
    name: 'Car Loan Calculator',
    description: 'Estimate monthly car payments and total loan costs.',
    href: '/finance/car-loan',
    icon: 'directions_car',
    features: ['Monthly Payment', 'Down Payment', 'Interest'],
  },
  {
    name: 'Interest Calculator',
    description: 'Compare simple and compound interest for savings or loans.',
    href: '/finance/interest',
    icon: 'percent',
    features: ['Simple', 'Compound', 'Growth Schedule'],
  },
  {
    name: 'Investment Calculator',
    description: 'Project wealth growth with compound interest and contributions.',
    href: '/finance/investment',
    icon: 'trending_up',
    features: ['ROI', 'Compound Growth', 'Regular Plans'],
  },
];

export default function FinancePage() {
  return (
    <div className="min-h-screen flex flex-col font-display bg-background-light">
      {/* Header */}
      <header className="w-full px-6 py-6 md:px-12 md:py-8 flex justify-between items-center bg-white border-b border-border-subtle z-50">
        <div className="flex items-center gap-8">
            <Link href="/" className="font-bold text-xl tracking-tighter hover:text-text-muted transition-colors">EasyCalc.</Link>
             <nav className="hidden md:flex gap-8 text-sm font-medium text-text-secondary">
                <span className="text-text-main cursor-default">Finance</span>
                <Link href="/life" className="hover:text-text-main transition-colors">Life</Link>
                <Link href="/math" className="hover:text-text-main transition-colors">Math</Link>
            </nav>
        </div>
      </header>

      <PageLayout>
        <div className="flex flex-col gap-16 py-12">
          {/* Page Hero */}
          <div className="space-y-6 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-text-muted">
              <Link href="/" className="hover:text-text-main transition-colors">Home</Link>
              <span className="text-gray-300">/</span>
              <span className="text-text-main">Finance</span>
            </div>
            <h1 className="text-display-large text-text-main tracking-tight">Finance Tools</h1>
            <p className="text-xl text-text-muted max-w-xl font-light leading-relaxed">
              Professional grade financial calculators for loans, investments, and savings.
            </p>
          </div>

          {/* Tools Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool) => (
              <Link key={tool.href} href={tool.href} className="block h-full">
                <Card hover className="h-full flex flex-col p-8">
                  <div className="w-12 h-12 mb-6 text-text-main flex items-center justify-start">
                    <span className="material-symbols-outlined text-4xl">{tool.icon}</span>
                  </div>
                  
                  <div className="flex-1 space-y-3">
                    <h2 className="text-lg font-semibold text-text-main flex items-center gap-2">
                      {tool.name}
                    </h2>
                    <p className="text-text-muted text-sm leading-relaxed">
                      {tool.description}
                    </p>
                  </div>

                  <div className="pt-8 mt-4 border-t border-border-subtle flex flex-wrap gap-2">
                    {tool.features.map((feature) => (
                      <span
                        key={feature}
                        className="text-[10px] uppercase tracking-wider font-medium text-text-muted bg-slate-100 px-2 py-1 rounded"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </PageLayout>
    </div>
  );
}
