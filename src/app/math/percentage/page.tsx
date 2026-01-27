'use client';

import { useState } from 'react';
import Card from '@/components/ui/minimal/Card';
import Input from '@/components/ui/minimal/Input';
import Button from '@/components/ui/minimal/Button';
import PageLayout from '@/components/ui/minimal/PageLayout';
import Link from 'next/link';

type CalcType = 'percent-of' | 'what-percent' | 'percent-change' | 'add-percent' | 'subtract-percent';

export default function PercentageCalculator() {
  const [calcType, setCalcType] = useState<CalcType>('percent-of');
  const [value1, setValue1] = useState<string>('');
  const [value2, setValue2] = useState<string>('');
  const [result, setResult] = useState<string | null>(null);

  const calculate = () => {
    const num1 = parseFloat(value1);
    const num2 = parseFloat(value2);

    if (isNaN(num1) || isNaN(num2)) {
      setResult(null);
      return;
    }

    let res: number;
    switch (calcType) {
      case 'percent-of':
        // X% of Y = ?
        res = (num1 / 100) * num2;
        setResult(`${num1}% of ${num2} is ${res % 1 === 0 ? res : res.toFixed(2)}`);
        break;
      case 'what-percent':
        // X is what % of Y?
        res = (num1 / num2) * 100;
        setResult(`${num1} is ${res.toFixed(2)}% of ${num2}`);
        break;
      case 'percent-change':
        // % change from X to Y
        res = ((num2 - num1) / num1) * 100;
        const direction = res > 0 ? 'increase' : 'decrease';
        setResult(`${Math.abs(res).toFixed(2)}% ${direction}`);
        break;
      case 'add-percent':
        // X + Y% = ?
        res = num1 * (1 + num2 / 100);
        setResult(`Result: ${res % 1 === 0 ? res : res.toFixed(2)}`);
        break;
      case 'subtract-percent':
        // X - Y% = ?
        res = num1 * (1 - num2 / 100);
        setResult(`Result: ${res % 1 === 0 ? res : res.toFixed(2)}`);
        break;
    }
  };

  const calcTypes = [
    { id: 'percent-of', name: 'Percentage Value', desc: 'Find X% of Y', label1: 'Percentage (%)', label2: 'Total Value' },
    { id: 'what-percent', name: 'Percentage Ratio', desc: 'X is what % of Y?', label1: 'Value (Part)', label2: 'Total Value' },
    { id: 'percent-change', name: 'Percent Change', desc: 'Change from X to Y', label1: 'Original Value', label2: 'New Value' },
    { id: 'add-percent', name: 'Increase Value', desc: 'Add X% to Y', label1: 'Base Value', label2: 'Percentage to Add' },
    { id: 'subtract-percent', name: 'Decrease Value', desc: 'Subtract X% from Y', label1: 'Base Value', label2: 'Percentage to Subtract' },
  ];

  const currentType = calcTypes.find((t) => t.id === calcType)!;

  return (
    <PageLayout maxWidth="wide">
      <div className="flex flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col gap-4 text-center md:text-left border-b border-gray-100 pb-10">
          <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-2 text-xs font-medium uppercase tracking-wider">
            <Link href="/math" className="text-text-muted hover:text-text-main transition-colors">Math</Link>
            <span className="text-gray-300">/</span>
            <span className="text-text-main">Percentage Calculator</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-light tracking-tight text-text-main">Percentage Operations</h1>
          <p className="text-text-muted text-lg font-light max-w-2xl leading-relaxed mx-auto md:mx-0">
            Easily solve percentage problems, including increases, decreases, differences, and ratios.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Input Section */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="space-y-6">
              
              <div>
                <label className="block text-sm font-medium text-text-main mb-3">Calculation Mode</label>
                <div className="grid grid-cols-1 gap-2">
                   {calcTypes.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => {
                        setCalcType(type.id as CalcType);
                        setResult(null);
                        setValue1('');
                        setValue2('');
                      }}
                      className={`px-4 py-3 rounded-xl text-left transition-all border ${
                        calcType === type.id
                          ? 'bg-gray-100 border-gray-200 ring-1 ring-gray-200'
                          : 'bg-white border-border-subtle text-text-muted hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                         <span className={`text-sm font-medium ${calcType === type.id ? 'text-text-main' : ''}`}>{type.name}</span>
                         {calcType === type.id && <span className="material-symbols-outlined text-sm">check</span>}
                      </div>
                      <div className="text-xs text-text-muted opacity-80 mt-0.5 font-light">{type.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-gray-100 pt-6 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300" key={calcType}>
                  <div>
                     <label className="block text-sm font-medium text-text-main mb-2">{currentType.label1}</label>
                     <Input 
                        type="number" 
                        value={value1}
                        onChange={(e) => setValue1(e.target.value)}
                        className="text-lg font-light"
                        placeholder="0"
                     />
                  </div>
                  <div>
                     <label className="block text-sm font-medium text-text-main mb-2">{currentType.label2}</label>
                     <Input 
                        type="number" 
                        value={value2}
                        onChange={(e) => setValue2(e.target.value)}
                         className="text-lg font-light"
                        placeholder="0"
                     />
                  </div>
                   <div className="pt-2">
                     <Button onClick={calculate} className="w-full">
                        Calculate Result
                     </Button>
                   </div>
              </div>

            </div>
          </div>

          {/* Result Section */}
          <div className="lg:col-span-7 flex flex-col gap-6">
             <Card className="flex flex-col justify-center items-center min-h-[300px] bg-white rounded-xl border border-border-subtle p-8 shadow-sm">
                 {result ? (
                     <div className="text-center animate-in scale-95 fade-in duration-300">
                        <p className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-6">Answer</p>
                        <h2 className="text-4xl md:text-5xl font-light tracking-tight text-text-main">
                            {result}
                        </h2>
                     </div>
                 ) : (
                    <div className="text-center opacity-40">
                         <span className="material-symbols-outlined text-6xl mb-4">percent</span>
                         <p className="text-lg font-light">Enter values to compute</p>
                    </div>
                 )}
             </Card>

             <div className="rounded-lg p-5 bg-gray-50 border border-gray-100">
                <h3 className="font-semibold text-text-main mb-3 text-sm">Examples</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div className="p-3 bg-white rounded-lg border border-gray-100 shadow-sm">
                        <strong className="text-text-main block mb-1">Discount</strong>
                        <span className="text-xs text-text-muted font-light">20% off $50 is $40 ($10 saved)</span>
                    </div>
                     <div className="p-3 bg-white rounded-lg border border-gray-100 shadow-sm">
                        <strong className="text-text-main block mb-1">Tip Calculation</strong>
                        <span className="text-xs text-text-muted font-light">15% tip on $80 is $12</span>
                    </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
