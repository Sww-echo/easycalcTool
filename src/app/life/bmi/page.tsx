'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import PageLayout from '@/components/ui/minimal/PageLayout';

interface BMIResult {
  bmi: number;
  category: string;
  color: string;
  advice: string;
  position: number;
}

export default function BMICalculator() {
  const [height, setHeight] = useState<string>('175');
  const [weight, setWeight] = useState<string>('70');
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [result, setResult] = useState<BMIResult | null>(null);

  const calculate = () => {
    const h = parseFloat(height);
    const w = parseFloat(weight);

    if (isNaN(h) || isNaN(w) || h <= 0 || w <= 0) {
      setResult(null);
      return;
    }

    let bmiValue = 0;
    if (unit === 'imperial') {
       bmiValue = 703 * w / (h * h);
    } else {
      const hM = h / 100;
      bmiValue = w / (hM * hM);
    }
    
    processBmi(bmiValue);
  };

  const processBmi = (bmi: number) => {
    let category = '';
    let color = '';
    let advice = '';
    let position = 0;

    const scaleMin = 15;
    const scaleMax = 40;
    const clampedBmi = Math.max(scaleMin, Math.min(scaleMax, bmi));
    position = ((clampedBmi - scaleMin) / (scaleMax - scaleMin)) * 100;

    if (bmi < 18.5) {
        category = 'Underweight';
        color = 'text-blue-500';
        advice = 'Below healthy range. Consult a healthcare provider.';
    } else if (bmi < 25) {
        category = 'Normal';
        color = 'text-emerald-600';
        advice = 'Healthy weight range. Keep active!';
    } else if (bmi < 30) {
        category = 'Overweight';
        color = 'text-orange-500';
        advice = 'Above healthy range. Small changes can help.';
    } else {
        category = 'Obesity';
        color = 'text-rose-500';
        advice = 'Increased health risks. Seek medical advice.';
    }

    setResult({ bmi, category, color, advice, position });
  };

  useEffect(() => {
    calculate();
  }, [height, weight, unit]);

  return (
    <div className="min-h-screen flex flex-col font-display bg-background-light">
      <header className="w-full px-6 py-6 md:px-12 md:py-8 flex justify-between items-center bg-white border-b border-border-subtle z-50">
        <div className="flex items-center gap-8">
            <Link href="/" className="font-bold text-xl tracking-tighter hover:text-text-muted transition-colors">EasyCalc.</Link>
             <nav className="hidden md:flex gap-8 text-sm font-medium text-text-secondary">
                 <Link href="/life" className="text-text-main hover:text-text-muted transition-colors">Life</Link>
            </nav>
        </div>
        <Link href="/life" className="text-sm font-medium text-text-muted hover:text-text-main transition-colors">Exit</Link>
      </header>

      <PageLayout>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-32 py-12">
            
            {/* INPUT SECTION */}
            <div className="lg:col-span-7 flex flex-col gap-16">
                 <div>
                     <h1 className="text-display-large text-text-main mb-6 tracking-tight">BMI Check.</h1>
                     <p className="text-xl text-text-muted font-light max-w-lg leading-relaxed">Ensure you are in a healthy range for your height.</p>
                </div>

                <div className="space-y-12">
                    {/* Unit Toggle */}
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-4">Unit System</label>
                        <div className="flex gap-4">
                            <button 
                                onClick={() => setUnit('metric')}
                                className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${unit === 'metric' ? 'bg-text-main text-white border-text-main' : 'bg-transparent text-text-muted border-border-subtle hover:bg-white'}`}
                            >
                                Metric (cm/kg)
                            </button>
                            <button 
                                onClick={() => setUnit('imperial')}
                                className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${unit === 'imperial' ? 'bg-text-main text-white border-text-main' : 'bg-transparent text-text-muted border-border-subtle hover:bg-white'}`}
                            >
                                Imperial (in/lbs)
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* Height */}
                         <div className="group">
                            <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-4">Height</label>
                            <div className="flex items-end gap-2 border-b border-border-subtle focus-within:border-primary transition-colors pb-2">
                                <input 
                                    type="number" 
                                    value={height} 
                                    onChange={(e) => setHeight(e.target.value)}
                                    className="w-full bg-transparent text-4xl font-light text-text-main outline-none"
                                />
                                <span className="text-xl text-text-muted mb-1">{unit === 'metric' ? 'cm' : 'in'}</span>
                            </div>
                        </div>

                        {/* Weight */}
                         <div className="group">
                            <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-4">Weight</label>
                             <div className="flex items-end gap-2 border-b border-border-subtle focus-within:border-primary transition-colors pb-2">
                                <input 
                                    type="number" 
                                    value={weight} 
                                    onChange={(e) => setWeight(e.target.value)}
                                    className="w-full bg-transparent text-4xl font-light text-text-main outline-none"
                                />
                                <span className="text-xl text-text-muted mb-1">{unit === 'metric' ? 'kg' : 'lbs'}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* RESULTS SECTION */}
            <div className="lg:col-span-5 flex flex-col justify-center">
                 <div className="bg-white rounded-3xl p-8 md:p-12 shadow-float border border-border-subtle flex flex-col gap-10">
                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <p className="text-xs font-bold uppercase tracking-widest text-text-muted">Your BMI</p>
                            {result && <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded bg-slate-50 ${result.color}`}>{result.category}</span>}
                        </div>
                        <h2 className="text-display-huge leading-none text-text-main tracking-tighter">
                            {result ? result.bmi.toFixed(1) : '--'}
                        </h2>
                    </div>

                    {/* Scale Visualization */}
                    <div className="relative pt-6 pb-2">
                        <div className="h-2 w-full bg-gradient-to-r from-blue-300 via-emerald-400 to-rose-400 rounded-full opacity-20"></div>
                        {result && (
                            <div 
                                className="absolute top-0 w-1 h-8 bg-text-main transition-all duration-500" 
                                style={{ left: `${result.position}%`, transform: 'translateX(-50%)' }}
                            ></div>
                        )}
                        <div className="flex justify-between text-[10px] text-text-muted font-mono pt-4 uppercase tracking-widest">
                            <span>Underweight</span>
                            <span>Normal</span>
                            <span>Overweight</span>
                            <span>Obese</span>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-border-subtle">
                        <p className="text-sm text-text-secondary leading-relaxed font-light">
                            {result ? result.advice : 'Enter your details to calculate.'}
                        </p>
                    </div>
                 </div>
            </div>

        </div>
      </PageLayout>
    </div>
  );
}
