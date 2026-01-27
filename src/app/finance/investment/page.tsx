'use client';

import { useState, useEffect } from 'react';
import Card from '@/components/ui/minimal/Card';
import Button from '@/components/ui/minimal/Button';
import Input from '@/components/ui/minimal/Input';
import PageLayout from '@/components/ui/minimal/PageLayout';
import Link from 'next/link';

type InvestType = 'lump-sum' | 'regular';

interface InvestmentResult {
  finalValue: number;
  totalInvested: number;
  totalReturn: number;
  returnRate: number;
  schedule: Array<{
    year: number;
    invested: number;
    value: number;
    growth: number;
  }>;
}

export default function InvestmentCalculator() {
  const [investType, setInvestType] = useState<InvestType>('lump-sum');
  const [initialAmount, setInitialAmount] = useState<string>('100000');
  const [monthlyAmount, setMonthlyAmount] = useState<string>('1000');
  const [annualReturn, setAnnualReturn] = useState<string>('8');
  const [years, setYears] = useState<string>('10');
  const [result, setResult] = useState<InvestmentResult | null>(null);

  const calculate = () => {
    const initial = parseFloat(initialAmount) || 0;
    const monthly = parseFloat(monthlyAmount) || 0;
    const rate = parseFloat(annualReturn) / 100;
    const n = parseInt(years);

    if (isNaN(rate) || isNaN(n) || n <= 0) {
        setResult(null);
        return;
    }

    const schedule: InvestmentResult['schedule'] = [];
    let totalInvested = 0;
    let currentValue = 0;

    if (investType === 'lump-sum') {
      // Lump sum investment
      totalInvested = initial;
      currentValue = initial;

      for (let year = 1; year <= n; year++) {
        currentValue = currentValue * (1 + rate);
        schedule.push({
          year,
          invested: initial,
          value: currentValue,
          growth: currentValue - initial,
        });
      }
    } else {
      // Regular investment (monthly)
      currentValue = initial;
      totalInvested = initial;
      const monthlyRate = rate / 12;

      for (let year = 1; year <= n; year++) {
        for (let month = 1; month <= 12; month++) {
          currentValue = currentValue * (1 + monthlyRate) + monthly;
          totalInvested += monthly;
        }
        schedule.push({
          year,
          invested: totalInvested,
          value: currentValue,
          growth: currentValue - totalInvested,
        });
      }
    }

    const totalReturn = currentValue - totalInvested;
    const returnRate = totalInvested > 0 ? (totalReturn / totalInvested) * 100 : 0;

    setResult({
      finalValue: currentValue,
      totalInvested,
      totalReturn,
      returnRate,
      schedule,
    });
  };

  useEffect(() => {
    calculate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [investType, initialAmount, monthlyAmount, annualReturn, years]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('zh-CN', {
      style: 'currency',
      currency: 'CNY',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <PageLayout maxWidth="wide">
      <div className="flex flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col gap-4 text-center md:text-left border-b border-gray-100 pb-10">
          <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-2 text-xs font-medium uppercase tracking-wider">
            <Link href="/finance" className="text-text-muted hover:text-text-main transition-colors">Finance</Link>
            <span className="text-gray-300">/</span>
            <span className="text-text-main">Investment</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-light tracking-tight text-text-main">Investment Calculator</h1>
          <p className="text-text-muted text-lg font-light max-w-2xl leading-relaxed mx-auto md:mx-0">
            Project your wealth growth over time with compound interest. Compare lump-sum vs. regular contributions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Input Section */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="space-y-6">
                
              <div>
                <label className="block text-sm font-medium text-text-main mb-2">Investment Strategy</label>
                <div className="flex border border-border-subtle rounded-lg overflow-hidden divide-x divide-gray-100">
                  <button
                    onClick={() => setInvestType('lump-sum')}
                    className={`flex-1 py-3 text-sm font-medium transition-all ${
                        investType === 'lump-sum' 
                        ? 'bg-gray-100 text-text-main font-semibold' 
                        : 'bg-white text-text-muted hover:bg-gray-50'
                    }`}
                  >
                    Lump Sum
                  </button>
                  <button
                    onClick={() => setInvestType('regular')}
                    className={`flex-1 py-3 text-sm font-medium transition-all ${
                        investType === 'regular' 
                        ? 'bg-gray-100 text-text-main font-semibold' 
                        : 'bg-white text-text-muted hover:bg-gray-50'
                    }`}
                  >
                    Regular Plan
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-main mb-2">
                    {investType === 'lump-sum' ? 'Initial Investment' : 'Starting Amount'}
                </label>
                <Input
                  className="text-lg font-light"
                  value={initialAmount}
                  onChange={(e) => setInitialAmount(e.target.value)}
                />
                 <div className="mt-3 flex gap-2 flex-wrap">
                  {[5, 10, 20, 50].map((v) => (
                    <button
                      key={v}
                      onClick={() => setInitialAmount((v * 10000).toString())}
                      className="px-3 py-1 text-xs bg-gray-50 text-text-muted hover:bg-gray-100 hover:text-text-main rounded-md transition-colors"
                    >
                      {v}万
                    </button>
                  ))}
                </div>
              </div>

              {investType === 'regular' && (
                  <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                    <label className="block text-sm font-medium text-text-main mb-2">Monthly Contribution</label>
                    <Input
                      className="text-lg font-light"
                      value={monthlyAmount}
                      onChange={(e) => setMonthlyAmount(e.target.value)}
                    />
                     <div className="mt-3 flex gap-2 flex-wrap">
                      {[1000, 2000, 5000].map((v) => (
                        <button
                          key={v}
                          onClick={() => setMonthlyAmount(v.toString())}
                          className="px-3 py-1 text-xs bg-gray-50 text-text-muted hover:bg-gray-100 hover:text-text-main rounded-md transition-colors"
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                  </div>
              )}

              <div>
                <label className="block text-sm font-medium text-text-main mb-2">Annual Return (%)</label>
                <Input
                  type="number"
                  step="0.1"
                  className="text-lg font-light"
                  value={annualReturn}
                  onChange={(e) => setAnnualReturn(e.target.value)}
                />
                 <div className="mt-3 flex gap-2 flex-wrap">
                  {[5, 8, 10, 15].map((v) => (
                    <button
                      key={v}
                      onClick={() => setAnnualReturn(v.toString())}
                      className="px-3 py-1 text-xs bg-gray-50 text-text-muted hover:bg-gray-100 hover:text-text-main rounded-md transition-colors"
                    >
                      {v}%
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-main mb-2">Time Horizon (Years)</label>
                <Input
                    type="number"
                    className="text-lg font-light"
                    value={years}
                    onChange={(e) => setYears(e.target.value)}
                />
                <div className="mt-3 flex gap-2 flex-wrap">
                  {[5, 10, 20, 30].map((v) => (
                    <button
                      key={v}
                      onClick={() => setYears(v.toString())}
                      className="px-3 py-1 text-xs bg-gray-50 text-text-muted hover:bg-gray-100 hover:text-text-main rounded-md transition-colors"
                    >
                      {v}年
                    </button>
                  ))}
                </div>
              </div>
            </div>
             <div className="pt-4">
                <Button 
                    variant="ghost" 
                    className="pl-0 hover:bg-transparent underline decoration-dotted"
                    onClick={() => {
                        setInvestType('lump-sum');
                        setInitialAmount('100000');
                        setMonthlyAmount('1000');
                        setAnnualReturn('8');
                        setYears('10');
                    }}
                >
                    Reset defaults
                </Button>
            </div>
          </div>

          {/* Result Section */}
          <div className="lg:col-span-7 flex flex-col gap-6">
             <Card className="flex flex-col justify-between min-h-[300px] bg-white rounded-xl border border-border-subtle p-8 shadow-sm">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-4">Future Value</p>
                  <div className="flex items-baseline gap-1">
                    <h2 className="text-6xl font-light tracking-tighter text-text-main">
                      {result ? formatCurrency(result.finalValue) : '¥0'}
                    </h2>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-8 mt-8 grid grid-cols-2 md:grid-cols-3 gap-8">
                     <div>
                        <p className="text-[10px] uppercase tracking-wider text-text-muted mb-2">Total Invested</p>
                        <p className="text-xl font-medium text-text-main">{result ? formatCurrency(result.totalInvested) : '-'}</p>
                    </div>
                     <div>
                        <p className="text-[10px] uppercase tracking-wider text-text-muted mb-2">Total Return</p>
                        <p className="text-xl font-medium text-text-main">{result ? formatCurrency(result.totalReturn) : '-'}</p>
                         <p className="text-xs text-green-600 font-medium mt-1">
                            {result ? `+${result.returnRate.toFixed(1)}%` : ''}
                        </p>
                    </div>
                </div>
            </Card>

            {/* Schedule Table (Simplified) */}
             <Card className="p-0 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
                    <h3 className="text-sm font-semibold text-text-main">Annual Growth</h3>
                </div>
                {result && result.schedule.length > 0 && (
                    <div className="max-h-[300px] overflow-y-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-white sticky top-0 z-10 text-xs uppercase text-text-muted font-medium tracking-wider">
                                <tr>
                                    <th className="px-6 py-3 border-b border-gray-100 font-semibold bg-white">Year</th>
                                    <th className="px-6 py-3 border-b border-gray-100 text-right font-semibold bg-white">Invested</th>
                                    <th className="px-6 py-3 border-b border-gray-100 text-right font-semibold bg-white">Value</th>
                                    <th className="px-6 py-3 border-b border-gray-100 text-right font-semibold bg-white hidden sm:table-cell">Growth</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {result.schedule.map((row) => (
                                    <tr key={row.year} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-3 font-medium text-text-main">Year {row.year}</td>
                                        <td className="px-6 py-3 text-right text-text-muted">{formatCurrency(row.invested)}</td>
                                        <td className="px-6 py-3 text-right text-text-main font-medium">{formatCurrency(row.value)}</td>
                                        <td className="px-6 py-3 text-right text-green-600 hidden sm:table-cell">+{formatCurrency(row.growth)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
             </Card>

             <div className="rounded-lg p-4 bg-gray-50 border border-gray-100 flex items-start gap-3">
              <span className="material-symbols-outlined text-gray-400 text-[20px] mt-0.5">lightbulb</span>
              <p className="text-sm text-text-muted leading-relaxed">
                <span className="font-semibold text-text-main">Rule of 72:</span> To double your money at {annualReturn}%, it will take approximately {(72 / parseFloat(annualReturn)).toFixed(1)} years.
              </p>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
