'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import PageLayout from '@/components/ui/minimal/PageLayout';

type PaymentType = 'equal-principal-interest' | 'equal-principal';

interface CalculationResult {
  monthlyPayment: number;
  totalPayment: number;
  totalInterest: number;
  months: number;
}

export default function MortgageCalculator() {
  const [loanAmount, setLoanAmount] = useState<string>('450,000');
  const [loanYears, setLoanYears] = useState<string>('30');
  const [interestRate, setInterestRate] = useState<string>('6.5');
  const [paymentType, setPaymentType] = useState<PaymentType>('equal-principal-interest');
  const [result, setResult] = useState<CalculationResult | null>(null);

  const calculate = () => {
    const principal = parseFloat(loanAmount.replace(/,/g, ''));
    const years = parseInt(loanYears);
    const rate = parseFloat(interestRate) / 100 / 12;
    const months = years * 12;

    if (isNaN(principal) || isNaN(years) || isNaN(rate) || principal <= 0 || years <= 0 || rate <= 0) {
      setResult(null);
      return;
    }

    let monthlyPayment = 0;
    let totalPayment = 0;
    let totalInterest = 0;

    if (paymentType === 'equal-principal-interest') {
      monthlyPayment = (principal * rate * Math.pow(1 + rate, months)) / (Math.pow(1 + rate, months) - 1);
      totalPayment = monthlyPayment * months;
      totalInterest = totalPayment - principal;
    } else {
        // Simple approximation for UI display for equal principal (initial payment)
        const monthlyPrincipal = principal / months;
        const initialInterest = principal * rate;
        monthlyPayment = monthlyPrincipal + initialInterest; // First month payment
        
        let remaining = principal;
        for (let i = 0; i < months; i++) {
            totalInterest += remaining * rate;
            remaining -= monthlyPrincipal;
        }
        totalPayment = principal + totalInterest;
    }

    setResult({ monthlyPayment, totalPayment, totalInterest, months });
  };

  useEffect(() => {
    calculate();
  }, [loanAmount, loanYears, interestRate, paymentType]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/[^0-9.]/g, '');
    setLoanAmount(rawValue);
  };

  // Visualization
  const principalAmount = result ? parseFloat(loanAmount.replace(/,/g, '')) : 0;
  const interestAmount = result ? result.totalInterest : 0;
  const totalAmount = principalAmount + interestAmount;
  
  const principalPercent = totalAmount > 0 ? (principalAmount / totalAmount) * 100 : 50;
  const interestPercent = totalAmount > 0 ? (interestAmount / totalAmount) * 100 : 50;
  
  const circumference = 100;
  const principalDash = `${principalPercent} ${circumference}`;
  const interestDash = `${interestPercent} ${circumference}`;
  const interestOffset = -principalPercent;

  return (
    <div className="min-h-screen flex flex-col font-display bg-background-light">
      {/* Minimal Header */}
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
                     <h1 className="text-display-large text-text-main mb-6 tracking-tight">Mortgage.</h1>
                     <p className="text-xl text-text-muted font-light max-w-lg leading-relaxed">Adjust the parameters to estimate your monthly financial commitment.</p>
                </div>

                <div className="space-y-12">
                    {/* Loan Amount */}
                    <div className="group">
                        <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-2">Loan Amount</label>
                        <div className="relative">
                            <span className="absolute left-0 bottom-4 text-3xl font-light text-text-muted">$</span>
                            <input 
                                type="text" 
                                value={loanAmount} 
                                onChange={handleAmountChange}
                                className="w-full bg-transparent border-b border-border-subtle py-2 pl-8 pr-4 text-5xl font-light text-text-main focus:border-primary outline-none transition-colors placeholder:text-gray-200"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* Interest Rate */}
                         <div className="group">
                            <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-4">Interest Rate</label>
                            <div className="flex items-end gap-2 border-b border-border-subtle focus-within:border-primary transition-colors pb-2">
                                <input 
                                    type="number" 
                                    value={interestRate} 
                                    onChange={(e) => setInterestRate(e.target.value)}
                                    step="0.1"
                                    className="w-full bg-transparent text-4xl font-light text-text-main outline-none"
                                />
                                <span className="text-xl text-text-muted mb-1">%</span>
                            </div>
                            <input 
                                type="range" 
                                min="0" max="15" step="0.1" 
                                value={interestRate}
                                onChange={(e) => setInterestRate(e.target.value)}
                                className="w-full mt-4"
                            />
                        </div>

                        {/* Loan Term */}
                         <div className="group">
                            <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-4">Loan Term</label>
                             <div className="flex items-end gap-2 border-b border-border-subtle focus-within:border-primary transition-colors pb-2">
                                <input 
                                    type="number" 
                                    value={loanYears} 
                                    onChange={(e) => setLoanYears(e.target.value)}
                                    step="1"
                                    className="w-full bg-transparent text-4xl font-light text-text-main outline-none"
                                />
                                <span className="text-xl text-text-muted mb-1">Years</span>
                            </div>
                             <input 
                                type="range" 
                                min="5" max="40" step="1" 
                                value={loanYears}
                                onChange={(e) => setLoanYears(e.target.value)}
                                className="w-full mt-4"
                            />
                        </div>
                    </div>

                    {/* Payment Type */}
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-4">Payment Type</label>
                        <div className="flex gap-4">
                            <label className="cursor-pointer">
                                <input 
                                    type="radio" 
                                    name="type" 
                                    checked={paymentType === 'equal-principal-interest'}
                                    onChange={() => setPaymentType('equal-principal-interest')}
                                    className="hidden peer"
                                />
                                <span className="inline-block px-4 py-2 rounded-lg text-sm font-medium text-text-muted border border-border-subtle hover:bg-white peer-checked:bg-text-main peer-checked:text-white peer-checked:border-text-main transition-all">
                                    Equal Payment
                                </span>
                            </label>
                            <label className="cursor-pointer">
                                <input 
                                    type="radio" 
                                    name="type" 
                                    checked={paymentType === 'equal-principal'}
                                    onChange={() => setPaymentType('equal-principal')}
                                    className="hidden peer"
                                />
                                <span className="inline-block px-4 py-2 rounded-lg text-sm font-medium text-text-muted border border-border-subtle hover:bg-white peer-checked:bg-text-main peer-checked:text-white peer-checked:border-text-main transition-all">
                                    Equal Principal
                                </span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>

            {/* RESULTS SECTION */}
            <div className="lg:col-span-5 flex flex-col justify-center">
                 <div className="bg-white rounded-3xl p-8 md:p-12 shadow-float border border-border-subtle">
                    <div className="mb-12">
                        <p className="text-xs font-bold uppercase tracking-widest text-text-muted mb-4">Monthly Payment</p>
                        <h2 className="text-display-large leading-none text-text-main tracking-tighter">
                            {result ? formatCurrency(result.monthlyPayment).split('.')[0] : '$0'}
                        </h2>
                        {paymentType === 'equal-principal' && (
                            <p className="text-sm text-text-muted mt-2">(First month)</p>
                        )}
                    </div>

                    <div className="flex items-center gap-8 mb-12">
                         <div className="relative size-24 flex-shrink-0">
                            <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                                <path className="text-slate-100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3"></path>
                                <path className="text-primary" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray={principalDash} strokeWidth="3"></path>
                                <path className="text-accent" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray={interestDash} strokeDashoffset={interestOffset} strokeWidth="3"></path>
                            </svg>
                        </div>
                        <div className="space-y-4 flex-1">
                            <div className="flex justify-between items-center text-sm">
                                <div className="flex items-center gap-2">
                                    <div className="size-2 rounded-full bg-primary"></div>
                                    <span className="text-text-muted">Principal</span>
                                </div>
                                <span className="font-medium">{formatCurrency(principalAmount)}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <div className="flex items-center gap-2">
                                    <div className="size-2 rounded-full bg-accent"></div>
                                    <span className="text-text-muted">Interest</span>
                                </div>
                                <span className="font-medium text-accent">{formatCurrency(interestAmount)}</span>
                            </div>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-border-subtle flex justify-between items-end">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-text-muted mb-1">Total Cost</p>
                            <p className="text-2xl font-semibold text-text-main">{result ? formatCurrency(result.totalPayment) : '-'}</p>
                        </div>
                        <button className="btn-minimal-outline !py-2 !px-4 text-xs uppercase tracking-wider">
                            Full Schedule
                        </button>
                    </div>
                 </div>
            </div>

        </div>
      </PageLayout>
    </div>
  );
}
