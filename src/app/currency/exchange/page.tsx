'use client';

import { useState } from 'react';
import Card from '@/components/ui/minimal/Card';
import Input from '@/components/ui/minimal/Input';
import Button from '@/components/ui/minimal/Button';
import PageLayout from '@/components/ui/minimal/PageLayout';
import Link from 'next/link';

const currencies = [
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', rate: 1 },
  { code: 'USD', name: 'US Dollar', symbol: '$', rate: 0.14 },
  { code: 'EUR', name: 'Euro', symbol: '€', rate: 0.13 },
  { code: 'GBP', name: 'British Pound', symbol: '£', rate: 0.11 },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', rate: 21.0 },
  { code: 'KRW', name: 'South Korean Won', symbol: '₩', rate: 185.0 },
  { code: 'HKD', name: 'Hong Kong Dollar', symbol: 'HK$', rate: 1.09 },
  { code: 'TWD', name: 'New Taiwan Dollar', symbol: 'NT$', rate: 4.5 },
  { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$', rate: 0.19 },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', rate: 0.21 },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', rate: 0.19 },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF', rate: 0.12 },
];

export default function ExchangeCalculator() {
  const [amount, setAmount] = useState<string>('1000');
  const [fromCurrency, setFromCurrency] = useState<string>('CNY');
  const [toCurrency, setToCurrency] = useState<string>('USD');
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const value = parseFloat(amount);
    if (isNaN(value) || value <= 0) return;

    const fromRate = currencies.find((c) => c.code === fromCurrency)?.rate || 1;
    const toRate = currencies.find((c) => c.code === toCurrency)?.rate || 1;

    // Convert to CNY first, then to target currency
    // Note: In a real app, base rates relative to a standard (like USD) are better
    const cnyAmount = value / fromRate;
    const converted = cnyAmount * toRate;

    setResult(converted);
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    if (result !== null) {
      setResult(null);
    }
  };

  const getSymbol = (code: string) => currencies.find((c) => c.code === code)?.symbol || '';
  //const getName = (code: string) => currencies.find((c) => c.code === code)?.name || ''; // Unused for now

  return (
    <PageLayout maxWidth="wide">
      <div className="flex flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col gap-4 text-center md:text-left border-b border-gray-100 pb-10">
          <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-2 text-xs font-medium uppercase tracking-wider">
            <Link href="/currency" className="text-text-muted hover:text-text-main transition-colors">Currency</Link>
            <span className="text-gray-300">/</span>
            <span className="text-text-main">Exchange Rate</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-light tracking-tight text-text-main">Currency Exchange</h1>
          <p className="text-text-muted text-lg font-light max-w-2xl leading-relaxed mx-auto md:mx-0">
             Real-time currency conversion for major global currencies. Calculating money transfer has never been easier.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Input Section */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <Card className="flex flex-col gap-8 p-6 md:p-8">
                <div>
                   <label className="block text-sm font-medium text-text-main mb-2">Amount</label>
                   <Input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="text-2xl font-light"
                  />
                </div>

                <div className="relative flex flex-col gap-4">
                      
                      <div className="relative">
                         <label className="block text-sm font-medium text-text-main mb-2">From</label>
                         <div className="relative">
                            <select
                              className="w-full appearance-none bg-gray-50 border border-border-subtle text-text-main rounded-lg py-3 px-4 pr-10 text-base focus:ring-1 focus:ring-black focus:border-black outline-none transition-all cursor-pointer hover:bg-gray-100"
                              value={fromCurrency}
                              onChange={(e) => setFromCurrency(e.target.value)}
                            >
                              {currencies.map((currency) => (
                                <option key={currency.code} value={currency.code}>
                                  {currency.code} - {currency.name}
                                </option>
                              ))}
                            </select>
                            <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-text-muted">
                              <span className="material-symbols-outlined text-sm">expand_more</span>
                            </div>
                         </div>
                      </div>

                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pt-6">
                        <button
                          onClick={swapCurrencies}
                          className="w-10 h-10 bg-white border border-border-subtle rounded-full shadow-md flex items-center justify-center text-text-main hover:bg-gray-50 hover:scale-105 transition-all text-sm"
                          title="Swap currencies"
                        >
                           <span className="material-symbols-outlined">swap_vert</span>
                        </button>
                      </div>

                      <div className="relative">
                         <label className="block text-sm font-medium text-text-main mb-2">To</label>
                          <div className="relative">
                            <select
                              className="w-full appearance-none bg-gray-50 border border-border-subtle text-text-main rounded-lg py-3 px-4 pr-10 text-base focus:ring-1 focus:ring-black focus:border-black outline-none transition-all cursor-pointer hover:bg-gray-100"
                              value={toCurrency}
                              onChange={(e) => setToCurrency(e.target.value)}
                            >
                              {currencies.map((currency) => (
                                <option key={currency.code} value={currency.code}>
                                  {currency.code} - {currency.name}
                                </option>
                              ))}
                            </select>
                            <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-text-muted">
                              <span className="material-symbols-outlined text-sm">expand_more</span>
                            </div>
                         </div>
                      </div>
                </div>

                <div className="pt-2">
                   <Button onClick={calculate} className="w-full" size="lg">Convert</Button>
                </div>
            </Card>

             <div className="rounded-lg p-5 bg-gray-50 border border-gray-100">
                <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-gray-400 text-xl mt-0.5">info</span>
                    <div>
                        <p className="text-sm text-text-muted leading-relaxed">
                            Rates provided are estimates for informational purposes only. Commercial banks may apply different rates for transactions.
                        </p>
                    </div>
                </div>
            </div>
          </div>

          {/* Result Section */}
          <div className="lg:col-span-7 space-y-8">
             <Card className="flex flex-col justify-center items-center text-center p-8 md:p-12 min-h-[300px] border border-border-subtle">
                {result !== null ? (
                  <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 w-full">
                    <div className="text-sm font-medium text-text-muted uppercase tracking-wider mb-6">
                      Conversion Result
                    </div>
                    
                    <div className="flex flex-col items-center gap-1 mb-8">
                         <div className="text-xl text-text-muted font-light">
                             {getSymbol(fromCurrency)} {parseFloat(amount).toLocaleString()} {fromCurrency} =
                         </div>
                         <div className="text-5xl md:text-7xl font-light text-text-main tracking-tighter">
                             {getSymbol(toCurrency)} {result.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                         </div>
                         <div className="text-xl font-light text-text-main mt-1 opacity-60">
                             {toCurrency}
                         </div>
                    </div>

                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-50 border border-gray-100">
                       <span className="text-xs font-mono text-text-muted">
                        1 {fromCurrency} ≈ {(result / parseFloat(amount)).toFixed(5)} {toCurrency}
                      </span>
                    </div>
                  </div>
                ) : (
                   <div className="flex flex-col items-center justify-center text-center opacity-40">
                    <span className="material-symbols-outlined text-6xl text-gray-300 mb-4">currency_exchange</span>
                    <h3 className="text-xl font-light text-text-main mb-2">
                      Ready to Convert
                    </h3>
                    <p className="text-text-muted max-w-sm text-sm">
                      Enter amount and currencies to calculate exchange.
                    </p>
                  </div>
                )}
             </Card>

             {/* Popular Rates */}
             {result !== null && (
               <div>
                  <h3 className="text-sm font-medium text-text-main mb-4 flex items-center gap-2">
                      <span className="w-1 h-4 bg-gray-200 rounded-full"></span> Other Currencies
                  </h3>
                   <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-in fade-in duration-700">
                     {currencies.filter(c => c.code !== fromCurrency && c.code !== toCurrency).slice(0, 4).map(curr => {
                       const rate = (curr.rate / (currencies.find(c => c.code === fromCurrency)?.rate || 1));
                       return (
                         <div key={curr.code} className="p-4 bg-white rounded-xl border border-border-subtle flex flex-col items-center justify-center gap-1 hover:border-gray-300 transition-colors">
                            <span className="text-[10px] uppercase tracking-wider text-text-muted">{curr.code}</span>
                            <span className="text-base font-medium text-text-main">
                              {curr.symbol} {(parseFloat(amount) * rate).toFixed(2)}
                            </span>
                         </div>
                       )
                     })}
                   </div>
               </div>
             )}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
