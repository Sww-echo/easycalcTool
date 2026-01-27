'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import PageLayout from '@/components/ui/minimal/PageLayout';

type InterestType = 'simple' | 'compound';

interface InterestResult {
  finalAmount: number;
  totalInterest: number;
  schedule: Array<{
    period: number;
    principal: number;
    interest: number;
    total: number;
  }>;
}

export default function InterestCalculator() {
  const [principal, setPrincipal] = useState<string>('10000');
  const [rate, setRate] = useState<string>('5');
  const [periods, setPeriods] = useState<string>('3');
  const [periodUnit, setPeriodUnit] = useState<'year' | 'month' | 'day'>('year');
  const [interestType, setInterestType] = useState<InterestType>('compound');
  const [result, setResult] = useState<InterestResult | null>(null);

  const calculate = () => {
    const p = parseFloat(principal);
    let r = parseFloat(rate) / 100;
    const n = parseInt(periods);

    if (isNaN(p) || isNaN(r) || isNaN(n) || p <= 0 || r <= 0 || n <= 0) {
      setResult(null);
      return;
    }

    if (periodUnit === 'month') {
      r = r / 12;
    } else if (periodUnit === 'day') {
      r = r / 365;
    }

    let finalAmount: number;
    let totalInterest: number;
    const schedule: InterestResult['schedule'] = [];

    if (interestType === 'simple') {
      totalInterest = p * r * n;
      finalAmount = p + totalInterest;

      for (let i = 1; i <= n; i++) {
        const periodInterest = p * r;
        schedule.push({
          period: i,
          principal: p,
          interest: periodInterest * i,
          total: p + periodInterest * i,
        });
      }
    } else {
      finalAmount = p * Math.pow(1 + r, n);
      totalInterest = finalAmount - p;

      let currentTotal = p;
      for (let i = 1; i <= n; i++) {
        const newTotal = p * Math.pow(1 + r, i);
        const periodInterest = newTotal - currentTotal;
        schedule.push({
          period: i,
          principal: currentTotal,
          interest: periodInterest,
          total: newTotal,
        });
        currentTotal = newTotal;
      }
    }

    setResult({
      finalAmount,
      totalInterest,
      schedule,
    });
  };

  useEffect(() => {
    calculate();
  }, [principal, rate, periods, periodUnit, interestType]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('zh-CN', {
      style: 'currency',
      currency: 'CNY',
      minimumFractionDigits: 2,
    }).format(value);
  };

  return (
    <div className="min-h-screen flex flex-col font-display bg-background-light">
      <header className="w-full px-6 py-6 md:px-12 md:py-8 flex justify-between items-center bg-white border-b border-border-subtle z-50">
        <div className="flex items-center gap-8">
            <Link href="/" className="font-bold text-xl tracking-tighter hover:text-text-muted transition-colors">EasyCalc.</Link>
             <nav className="hidden md:flex gap-8 text-sm font-medium text-text-secondary">
                 <Link href="/finance" className="text-text-main hover:text-text-muted transition-colors">Finance</Link>
            </nav>
        </div>
        <Link href="/finance" className="text-sm font-medium text-text-muted hover:text-text-main transition-colors">Exit</Link>
      </header>

      <PageLayout>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-32 py-12">
            
            {/* INPUT SECTION */}
            <div className="lg:col-span-7 flex flex-col gap-16">
                 <div>
                     <h1 className="text-display-large text-text-main mb-6 tracking-tight">Interest.</h1>
                     <h2 className="text-xl text-text-muted font-light max-w-lg leading-relaxed">Watch your money grow with compound or simple interest calculations.</h2>
                </div>

                <div className="space-y-12">
                    {/* Interest Type */}
                     <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-4">Model</label>
                        <div className="flex gap-4">
                            <label className="cursor-pointer">
                                <input 
                                    type="radio" 
                                    name="interestType" 
                                    checked={interestType === 'compound'}
                                    onChange={() => setInterestType('compound')}
                                    className="hidden peer"
                                />
                                <span className="inline-block px-4 py-2 rounded-lg text-sm font-medium text-text-muted border border-border-subtle hover:bg-white peer-checked:bg-text-main peer-checked:text-white peer-checked:border-text-main transition-all">
                                    Compound
                                </span>
                            </label>
                            <label className="cursor-pointer">
                                <input 
                                    type="radio" 
                                    name="interestType" 
                                    checked={interestType === 'simple'}
                                    onChange={() => setInterestType('simple')}
                                    className="hidden peer"
                                />
                                <span className="inline-block px-4 py-2 rounded-lg text-sm font-medium text-text-muted border border-border-subtle hover:bg-white peer-checked:bg-text-main peer-checked:text-white peer-checked:border-text-main transition-all">
                                    Simple
                                </span>
                            </label>
                        </div>
                    </div>

                    {/* Principal */}
                    <div className="group">
                        <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-2">Principal</label>
                        <div className="relative">
                            <span className="absolute left-0 bottom-4 text-3xl font-light text-text-muted">¥</span>
                            <input 
                                type="text" 
                                value={principal} 
                                onChange={(e) => setPrincipal(e.target.value)}
                                className="w-full bg-transparent border-b border-border-subtle py-2 pl-8 pr-4 text-5xl font-light text-text-main focus:border-primary outline-none transition-colors placeholder:text-gray-200"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* Rate */}
                         <div className="group">
                            <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-4">Rate</label>
                            <div className="flex items-end gap-2 border-b border-border-subtle focus-within:border-primary transition-colors pb-2">
                                <input 
                                    type="number" 
                                    value={rate} 
                                    onChange={(e) => setRate(e.target.value)}
                                    step="0.01"
                                    className="w-full bg-transparent text-4xl font-light text-text-main outline-none"
                                />
                                <span className="text-xl text-text-muted mb-1">%</span>
                            </div>
                        </div>

                        {/* Duration */}
                         <div className="group">
                            <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-4">Duration</label>
                             <div className="flex items-end gap-2 border-b border-border-subtle focus-within:border-primary transition-colors pb-2">
                                <input 
                                    type="number" 
                                    value={periods} 
                                    onChange={(e) => setPeriods(e.target.value)}
                                    step="1"
                                    className="w-full bg-transparent text-4xl font-light text-text-main outline-none"
                                />
                                <select 
                                     value={periodUnit}
                                     onChange={(e) => setPeriodUnit(e.target.value as any)}
                                     className="bg-transparent border-none text-xl text-text-muted mb-1 font-light outline-none cursor-pointer"
                                 >
                                     <option value="year">Years</option>
                                     <option value="month">Months</option>
                                     <option value="day">Days</option>
                                 </select>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* RESULTS SECTION */}
            <div className="lg:col-span-5 flex flex-col justify-center">
                 <div className="bg-white rounded-3xl p-8 md:p-12 shadow-float border border-border-subtle flex flex-col gap-10">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-text-muted mb-4">Final Amount</p>
                        <h2 className="text-display-huge leading-none text-text-main tracking-tighter">
                            {result ? formatCurrency(result.finalAmount).replace(/[^0-9.,]/g,'').split('.')[0] : '0'}
                        </h2>
                        <span className="text-sm text-text-muted mt-2 block">
                            Total Interest: <span className="text-emerald-600 font-medium">{result ? formatCurrency(result.totalInterest) : '-'}</span>
                        </span>
                    </div>

                    <div className="max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                         <table className="w-full text-sm">
                            <thead className="text-xs font-bold uppercase tracking-widest text-text-muted sticky top-0 bg-white">
                                <tr>
                                    <th className="text-left pb-4">Year</th>
                                    <th className="text-right pb-4">Interest</th>
                                    <th className="text-right pb-4">Total</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border-subtle">
                                {result?.schedule.map((row) => (
                                    <tr key={row.period} className="group hover:bg-slate-50 transition-colors">
                                        <td className="py-3 text-text-secondary">{row.period}</td>
                                        <td className="py-3 text-right text-emerald-600 font-medium">+{formatCurrency(row.interest - ((row.period > 1 && result.schedule[row.period-2]) ? result.schedule[row.period-2].interest : 0))}</td>
                                        <td className="py-3 text-right text-text-main font-semibold group-hover:text-primary transition-colors">{formatCurrency(row.total)}</td>
                                    </tr>
                                ))}
                            </tbody>
                         </table>
                    </div>
                 </div>
            </div>

        </div>
      </PageLayout>
    </div>
  );
}
