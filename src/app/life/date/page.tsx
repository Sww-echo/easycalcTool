'use client';

import { useState } from 'react';
import Card from '@/components/ui/minimal/Card';
import Input from '@/components/ui/minimal/Input';
import Button from '@/components/ui/minimal/Button';
import PageLayout from '@/components/ui/minimal/PageLayout';
import Link from 'next/link';

type CalcMode = 'diff' | 'add' | 'subtract';

export default function DateCalculator() {
  const [mode, setMode] = useState<CalcMode>('diff');
  const [date1, setDate1] = useState<string>(new Date().toISOString().split('T')[0]);
  const [date2, setDate2] = useState<string>('');
  const [daysToAdd, setDaysToAdd] = useState<string>('30');
  const [result, setResult] = useState<{
    days?: number;
    weeks?: number;
    months?: number;
    years?: number;
    resultDate?: string;
    weekday?: string;
  } | null>(null);

  const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const calculate = () => {
    if (mode === 'diff') {
      if (!date1 || !date2) return;

      const d1 = new Date(date1);
      const d2 = new Date(date2);
      const diffTime = d2.getTime() - d1.getTime();
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

      setResult({
        days: Math.abs(diffDays),
        weeks: Math.floor(Math.abs(diffDays) / 7),
        months: Math.floor(Math.abs(diffDays) / 30),
        years: Math.floor(Math.abs(diffDays) / 365),
      });
    } else {
      if (!date1 || !daysToAdd) return;

      const d = new Date(date1);
      const days = parseInt(daysToAdd);

      if (mode === 'add') {
        d.setDate(d.getDate() + days);
      } else {
        d.setDate(d.getDate() - days);
      }

      setResult({
        resultDate: d.toISOString().split('T')[0],
        weekday: weekdays[d.getDay()],
      });
    }
  };

  return (
    <PageLayout maxWidth="wide">
      <div className="flex flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col gap-4 text-center md:text-left border-b border-gray-100 pb-10">
          <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-2 text-xs font-medium uppercase tracking-wider">
            <Link href="/life" className="text-text-muted hover:text-text-main transition-colors">Life</Link>
            <span className="text-gray-300">/</span>
            <span className="text-text-main">Date Calculator</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-light tracking-tight text-text-main">Date & Time</h1>
          <p className="text-text-muted text-lg font-light max-w-2xl leading-relaxed mx-auto md:mx-0">
            Calculate the duration between two dates or determine a future or past date by adding/subtracting days.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Input Section */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="space-y-6">
                
              <div>
                <label className="block text-sm font-medium text-text-main mb-2">Calculation Mode</label>
                <div className="flex border border-border-subtle rounded-lg overflow-hidden divide-x divide-gray-100">
                  <button
                    onClick={() => { setMode('diff'); setResult(null); }}
                    className={`flex-1 py-3 text-sm font-medium transition-all ${
                        mode === 'diff' 
                        ? 'bg-gray-100 text-text-main font-semibold' 
                        : 'bg-white text-text-muted hover:bg-gray-50'
                    }`}
                  >
                    Duration
                  </button>
                  <button
                    onClick={() => { setMode('add'); setResult(null); }}
                    className={`flex-1 py-3 text-sm font-medium transition-all ${
                        mode === 'add' 
                        ? 'bg-gray-100 text-text-main font-semibold' 
                        : 'bg-white text-text-muted hover:bg-gray-50'
                    }`}
                  >
                    Add Days
                  </button>
                  <button
                    onClick={() => { setMode('subtract'); setResult(null); }}
                    className={`flex-1 py-3 text-sm font-medium transition-all ${
                        mode === 'subtract' 
                        ? 'bg-gray-100 text-text-main font-semibold' 
                        : 'bg-white text-text-muted hover:bg-gray-50'
                    }`}
                  >
                    Subtract
                  </button>
                </div>
              </div>

               {mode === 'diff' ? (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">
                        Start Date
                      </label>
                      <Input
                        type="date"
                        className="w-full text-lg font-light"
                        value={date1}
                        onChange={(e) => setDate1(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">
                        End Date
                      </label>
                      <Input
                        type="date"
                         className="w-full text-lg font-light"
                        value={date2}
                        onChange={(e) => setDate2(e.target.value)}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">
                         Base Date
                      </label>
                      <Input
                        type="date"
                         className="w-full text-lg font-light"
                        value={date1}
                        onChange={(e) => setDate1(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">
                        {mode === 'add' ? 'Days to Add' : 'Days to Subtract'}
                      </label>
                      <Input
                        type="number"
                        className="w-full text-lg font-light"
                        value={daysToAdd}
                        onChange={(e) => setDaysToAdd(e.target.value)}
                        placeholder="Enter number of days"
                      />
                      <div className="mt-3 flex gap-2 flex-wrap">
                        {[7, 30, 90, 100, 365].map((d) => (
                          <button
                            key={d}
                            onClick={() => setDaysToAdd(d.toString())}
                            className="px-3 py-1 text-xs bg-gray-50 text-text-muted hover:bg-gray-100 hover:text-text-main rounded-md transition-colors"
                          >
                            {d}d
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}

              <div className="pt-4">
                 <Button onClick={calculate} className="w-full">
                    Calculate
                 </Button>
              </div>
            </div>
            
            <div className="rounded-lg p-4 bg-gray-50 border border-gray-100 flex items-start gap-3">
              <span className="material-symbols-outlined text-gray-400 text-[20px] mt-0.5">info</span>
              <p className="text-sm text-text-muted leading-relaxed">
                Date calculations include the start date but exclude the end date in duration mode. Leap years are automatically accounted for.
              </p>
            </div>
          </div>

          {/* Result Section */}
          <div className="lg:col-span-7 flex flex-col gap-6">
             <Card className="flex flex-col justify-between min-h-[300px] bg-white rounded-xl border border-border-subtle p-8 shadow-sm">
                <div>
                   <p className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-4">Calculation Result</p>
                   {result ? (
                        <>
                            {mode === 'diff' ? (
                                <div>
                                     <div className="flex items-baseline gap-2 mb-2">
                                        <h2 className="text-6xl font-light tracking-tighter text-text-main">
                                            {result.days?.toLocaleString()}
                                        </h2>
                                        <span className="text-xl text-text-muted font-light">days</span>
                                    </div>
                                </div>
                            ) : (
                                <div>
                                     <div className="flex flex-col gap-1 mb-2">
                                        <h2 className="text-6xl font-light tracking-tighter text-text-main">
                                            {result.resultDate}
                                        </h2>
                                        <span className="text-xl text-text-main font-light">{result.weekday}</span>
                                    </div>
                                </div>
                            )}
                        </>
                   ) : (
                        <div className="flex items-baseline gap-1">
                            <span className="text-6xl font-light tracking-tighter text-gray-200">--</span>
                        </div>
                   )}
                </div>

                {mode === 'diff' && result && (
                    <div className="border-t border-gray-100 pt-8 mt-8 grid grid-cols-3 gap-6">
                        <div>
                            <p className="text-[10px] uppercase tracking-wider text-text-muted mb-1">Weeks</p>
                            <p className="text-xl font-medium text-text-main">{result.weeks?.toLocaleString()}</p>
                        </div>
                        <div>
                            <p className="text-[10px] uppercase tracking-wider text-text-muted mb-1">Months (Approx)</p>
                            <p className="text-xl font-medium text-text-main">{result.months?.toLocaleString()}</p>
                        </div>
                        <div>
                            <p className="text-[10px] uppercase tracking-wider text-text-muted mb-1">Years (Approx)</p>
                            <p className="text-xl font-medium text-text-main">{result.years?.toLocaleString()}</p>
                        </div>
                    </div>
                )}
            </Card>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
