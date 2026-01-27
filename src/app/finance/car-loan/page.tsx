'use client';

import { useState, useEffect } from 'react';
import Card from '@/components/ui/minimal/Card';
import Button from '@/components/ui/minimal/Button';
import Input from '@/components/ui/minimal/Input';
import PageLayout from '@/components/ui/minimal/PageLayout';
import Link from 'next/link';


interface LoanResult {
  monthlyPayment: number;
  totalPayment: number;
  totalInterest: number;
  downPayment: number;
}

export default function CarLoanCalculator() {
  const [carPrice, setCarPrice] = useState<string>('200000');
  const [downPaymentPercent, setDownPaymentPercent] = useState<string>('30');
  const [loanYears, setLoanYears] = useState<string>('3');
  const [interestRate, setInterestRate] = useState<string>('4.5');
  const [result, setResult] = useState<LoanResult | null>(null);

  const calculate = () => {
    const price = parseFloat(carPrice);
    const downPercent = parseFloat(downPaymentPercent);
    const years = parseInt(loanYears);
    const rate = parseFloat(interestRate) / 100 / 12;

    if (isNaN(price) || isNaN(downPercent) || isNaN(years) || isNaN(rate)) {
      setResult(null);
      return;
    }

    const downPayment = price * (downPercent / 100);
    const principal = price - downPayment;
    const months = years * 12;

    // 等额本息
    const monthlyPayment = (principal * rate * Math.pow(1 + rate, months)) / (Math.pow(1 + rate, months) - 1);
    const totalPayment = monthlyPayment * months;
    const totalInterest = totalPayment - principal;

    setResult({
      monthlyPayment,
      totalPayment,
      totalInterest,
      downPayment,
    });
  };

  useEffect(() => {
    calculate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [carPrice, downPaymentPercent, loanYears, interestRate]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('zh-CN', {
      style: 'currency',
      currency: 'CNY',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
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
            <span className="text-text-main">Car Loan</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-light tracking-tight text-text-main">Car Loan Calculator</h1>
          <p className="text-text-muted text-lg font-light max-w-2xl leading-relaxed mx-auto md:mx-0">
            Calculate your monthly car payments, down payment, and total interest with ease.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Input Section */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-text-main mb-2">Car Price</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="text-text-muted font-light">¥</span>
                  </div>
                  <Input
                    className="pl-8 text-lg font-light"
                    value={carPrice}
                    onChange={(e) => setCarPrice(e.target.value)}
                  />
                </div>
                <div className="mt-3 flex gap-2 flex-wrap">
                  {[10, 20, 30, 50].map((v) => (
                    <button
                      key={v}
                      onClick={() => setCarPrice((v * 10000).toString())}
                      className="px-3 py-1 text-xs bg-gray-50 text-text-muted hover:bg-gray-100 hover:text-text-main rounded-md transition-colors"
                    >
                      {v}万
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-main mb-2">Down Payment (%)</label>
                <div className="flex items-center gap-4">
                   <div className="flex-1">
                      <Input
                        type="number"
                        className="text-lg font-light"
                        value={downPaymentPercent}
                        onChange={(e) => setDownPaymentPercent(e.target.value)}
                      />
                   </div>
                   <input 
                      type="range" 
                      min="0" 
                      max="90" 
                      step="5" 
                      value={downPaymentPercent}
                      onChange={(e) => setDownPaymentPercent(e.target.value)}
                      className="w-24"
                   />
                </div>
                 <div className="mt-3 flex gap-2 flex-wrap">
                  {[20, 30, 40, 50].map((v) => (
                    <button
                      key={v}
                      onClick={() => setDownPaymentPercent(v.toString())}
                      className="px-3 py-1 text-xs bg-gray-50 text-text-muted hover:bg-gray-100 hover:text-text-main rounded-md transition-colors"
                    >
                      {v}%
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-main mb-2">Loan Term (Years)</label>
                <Input
                  type="number"
                  className="text-lg font-light"
                  value={loanYears}
                  onChange={(e) => setLoanYears(e.target.value)}
                />
                 <div className="mt-3 flex gap-2 flex-wrap">
                  {[1, 2, 3, 5].map((v) => (
                    <button
                      key={v}
                      onClick={() => setLoanYears(v.toString())}
                      className="px-3 py-1 text-xs bg-gray-50 text-text-muted hover:bg-gray-100 hover:text-text-main rounded-md transition-colors"
                    >
                      {v}年
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-main mb-2">Interest Rate (%)</label>
                <Input
                  type="number"
                  step="0.01"
                  className="text-lg font-light"
                  value={interestRate}
                  onChange={(e) => setInterestRate(e.target.value)}
                />
                 <div className="mt-3 flex gap-2 flex-wrap">
                  {[3.5, 4.5, 5, 6].map((v) => (
                    <button
                      key={v}
                      onClick={() => setInterestRate(v.toString())}
                      className="px-3 py-1 text-xs bg-gray-50 text-text-muted hover:bg-gray-100 hover:text-text-main rounded-md transition-colors"
                    >
                      {v}%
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
                        setCarPrice('200000');
                        setDownPaymentPercent('30');
                        setLoanYears('3');
                        setInterestRate('4.5');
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
                <div className="flex items-center justify-between mb-8">
                     <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">Estimated Monthly Payment</p>
                </div>
               
                <div className="flex items-baseline gap-1">
                  <h2 className="text-6xl font-light tracking-tighter text-text-main">
                    {result ? formatCurrency(result.monthlyPayment).split('.')[0] : '¥0'}
                  </h2>
                   <span className="text-2xl text-gray-300 font-light">
                    {result ? '.' + formatCurrency(result.monthlyPayment).split('.')[1] : '.00'}
                  </span>
                </div>
              </div>
              
              <div className="border-t border-gray-100 pt-8 mt-8">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div>
                        <p className="text-[10px] uppercase tracking-wider text-text-muted mb-2">Down Payment</p>
                        <p className="text-base font-medium text-text-main">{result ? formatCurrency(result.downPayment) : '-'}</p>
                    </div>
                     <div>
                        <p className="text-[10px] uppercase tracking-wider text-text-muted mb-2">Loan Principal</p>
                        <p className="text-base font-medium text-text-main">{result ? formatCurrency(parseFloat(carPrice) - result.downPayment) : '-'}</p>
                    </div>
                     <div>
                        <p className="text-[10px] uppercase tracking-wider text-text-muted mb-2">Total Interest</p>
                        <p className="text-base font-medium text-text-main">{result ? formatCurrency(result.totalInterest) : '-'}</p>
                    </div>
                     <div>
                        <p className="text-[10px] uppercase tracking-wider text-text-muted mb-2">Total Cost</p>
                        <p className="text-base font-medium text-text-main">{result ? formatCurrency(result.totalPayment + result.downPayment) : '-'}</p>
                    </div>
                  </div>
              </div>
            </Card>

            {/* Visual Bar */}
            <Card className="p-8">
                 <h3 className="text-sm font-semibold text-text-main mb-6">Cost Breakdown</h3>
                 {result && (
                    <div className="space-y-4">
                        <div className="flex h-4 rounded-full overflow-hidden w-full">
                            <div className="bg-gray-200" style={{ width: `${parseFloat(downPaymentPercent)}%` }} title="Down Payment" />
                            <div className="bg-black" style={{ width: `${(100 - parseFloat(downPaymentPercent)) * (1 - (result.totalInterest / result.totalPayment))}%` }} title="Principal" />
                            <div className="bg-gray-400" style={{ width: `${(100 - parseFloat(downPaymentPercent)) * (result.totalInterest / result.totalPayment)}%` }} title="Interest" />
                        </div>
                        <div className="flex gap-6 text-xs text-text-muted">
                            <div className="flex items-center gap-2">
                                <div className="size-2 rounded-full bg-gray-200"></div>
                                <span>Down Payment</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="size-2 rounded-full bg-black"></div>
                                <span>Principal Loan</span>
                            </div>
                             <div className="flex items-center gap-2">
                                <div className="size-2 rounded-full bg-gray-400"></div>
                                <span>Interest</span>
                            </div>
                        </div>
                    </div>
                 )}
            </Card>

            <div className="rounded-lg p-4 bg-gray-50 border border-gray-100 flex items-start gap-3">
              <span className="material-symbols-outlined text-gray-400 text-[20px] mt-0.5">lightbulb</span>
              <p className="text-sm text-text-muted leading-relaxed">
                <span className="font-semibold text-text-main">Tip:</span> A larger down payment can significantly reduce your monthly payments and total interest paid.
              </p>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
