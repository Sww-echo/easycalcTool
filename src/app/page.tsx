'use client';

import Link from 'next/link';
import PageLayout from '@/components/ui/minimal/PageLayout';
import Card from '@/components/ui/minimal/Card';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
       {/* Minimal Header */}
       <header className="w-full px-6 py-6 md:px-12 md:py-8 flex justify-between items-center z-50">
        <div className="font-bold text-xl tracking-tighter">EasyCalc.</div>
        <nav className="hidden md:flex gap-8 text-sm font-medium text-text-secondary">
            <Link href="/finance" className="hover:text-text-main transition-colors">Finance</Link>
            <Link href="/life" className="hover:text-text-main transition-colors">Life</Link>
            <Link href="/math" className="hover:text-text-main transition-colors">Math</Link>
        </nav>
        <div className="flex gap-4">
             <Link href="/login" className="text-sm font-medium hover:text-primary transition-colors">
                Log in
             </Link>
        </div>
      </header>

      <PageLayout className="flex-1 flex flex-col justify-center gap-20 md:gap-32 py-20">
        {/* Massive Hero */}
        <section className="flex flex-col gap-8 max-w-4xl">
          <h1 className="text-display-huge text-text-main leading-[0.9] tracking-tighter">
            Calculators,<br/>
            <span className="text-text-muted">Reimagined.</span>
          </h1>
          <p className="text-xl md:text-2xl text-text-secondary max-w-xl font-light leading-relaxed">
            Fast, private, and minimal. Compute everything from mortgages to BMI without the clutter.
          </p>
          <div className="flex gap-4 mt-4">
             <Link href="/finance/mortgage" className="btn-minimal-primary">
                Try Mortgage Calc
             </Link>
             <Link href="#tools" className="btn-minimal-outline">
                Explore All
             </Link>
          </div>
        </section>

        {/* Categories Grid */}
        <section id="tools" className="space-y-12">
            <div className="border-b border-border-subtle pb-4">
                <h2 className="text-sm font-semibold uppercase tracking-widest text-text-muted">Essentials</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <Link href="/finance/mortgage" className="block">
                    <Card hover className="h-full flex flex-col justify-between min-h-[200px]">
                        <div>
                             <span className="material-symbols-outlined text-4xl text-text-main mb-4">real_estate_agent</span>
                             <h3 className="text-lg font-semibold mb-1">Mortgage Calculator</h3>
                             <p className="text-sm text-text-muted">Amortization schedules & monthly payments.</p>
                        </div>
                        <div className="text-right">
                             <span className="text-sm font-medium underline decoration-border-subtle underline-offset-4">Calculate &rarr;</span>
                        </div>
                    </Card>
                </Link>

                <Link href="/life/bmi" className="block">
                    <Card hover className="h-full flex flex-col justify-between min-h-[200px]">
                        <div>
                             <span className="material-symbols-outlined text-4xl text-text-main mb-4">monitor_heart</span>
                             <h3 className="text-lg font-semibold mb-1">BMI Check</h3>
                             <p className="text-sm text-text-muted">Body mass index & health categories.</p>
                        </div>
                        <div className="text-right">
                             <span className="text-sm font-medium underline decoration-border-subtle underline-offset-4">Check Health &rarr;</span>
                        </div>
                    </Card>
                </Link>

                <Link href="/finance/interest" className="block">
                    <Card hover className="h-full flex flex-col justify-between min-h-[200px]">
                        <div>
                             <span className="material-symbols-outlined text-4xl text-text-main mb-4">percent</span>
                             <h3 className="text-lg font-semibold mb-1">Interest Growth</h3>
                             <p className="text-sm text-text-muted">Compound vs Simple interest comparison.</p>
                        </div>
                        <div className="text-right">
                             <span className="text-sm font-medium underline decoration-border-subtle underline-offset-4">Grow Wealth &rarr;</span>
                        </div>
                    </Card>
                </Link>

                 <Link href="/currency" className="block">
                    <Card hover className="h-full flex flex-col justify-between min-h-[200px]">
                        <div>
                             <span className="material-symbols-outlined text-4xl text-text-main mb-4">currency_exchange</span>
                             <h3 className="text-lg font-semibold mb-1">Currency</h3>
                             <p className="text-sm text-text-muted">Live exchange rates & conversion.</p>
                        </div>
                        <div className="text-right">
                             <span className="text-sm font-medium underline decoration-border-subtle underline-offset-4">Convert &rarr;</span>
                        </div>
                    </Card>
                </Link>
            </div>
        </section>

        {/* All Categories List */}
         <section className="space-y-12">
            <div className="border-b border-border-subtle pb-4 flex justify-between items-end">
                <h2 className="text-sm font-semibold uppercase tracking-widest text-text-muted">All Categories</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-4">
                 <Link href="/finance" className="group flex items-center justify-between py-4 border-b border-border-subtle">
                     <span className="text-lg font-medium group-hover:pl-2 transition-all">Finance</span>
                     <span className="text-text-muted text-sm opacity-0 group-hover:opacity-100 transition-opacity">12 Tools</span>
                 </Link>
                 <Link href="/math" className="group flex items-center justify-between py-4 border-b border-border-subtle">
                     <span className="text-lg font-medium group-hover:pl-2 transition-all">Math</span>
                     <span className="text-text-muted text-sm opacity-0 group-hover:opacity-100 transition-opacity">8 Tools</span>
                 </Link>
                 <Link href="/life" className="group flex items-center justify-between py-4 border-b border-border-subtle">
                     <span className="text-lg font-medium group-hover:pl-2 transition-all">Life</span>
                     <span className="text-text-muted text-sm opacity-0 group-hover:opacity-100 transition-opacity">5 Tools</span>
                 </Link>
                 <Link href="/unit" className="group flex items-center justify-between py-4 border-b border-border-subtle">
                     <span className="text-lg font-medium group-hover:pl-2 transition-all">Unit Converters</span>
                     <span className="text-text-muted text-sm opacity-0 group-hover:opacity-100 transition-opacity">20+ Units</span>
                 </Link>
            </div>
         </section>

      </PageLayout>
      
      <footer className="py-8 text-center text-sm text-text-muted">
          <p>&copy; {new Date().getFullYear()} EasyCalc. Minimal. Private. Free.</p>
      </footer>
    </div>
  );
}
