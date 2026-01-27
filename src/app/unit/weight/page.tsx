'use client';

import { useState } from 'react';
import Card from '@/components/ui/minimal/Card';
import Input from '@/components/ui/minimal/Input';
import Button from '@/components/ui/minimal/Button';
import PageLayout from '@/components/ui/minimal/PageLayout';
import Link from 'next/link';

const units = [
  { id: 'kg', name: 'Kilogram (kg)', factor: 1 },
  { id: 'g', name: 'Gram (g)', factor: 0.001 },
  { id: 'mg', name: 'Milligram (mg)', factor: 0.000001 },
  { id: 't', name: 'Metric Ton (t)', factor: 1000 },
  { id: 'lb', name: 'Pound (lb)', factor: 0.453592 },
  { id: 'oz', name: 'Ounce (oz)', factor: 0.0283495 },
  { id: 'st', name: 'Stone (st)', factor: 6.35029 },
];

export default function WeightConverter() {
  const [value, setValue] = useState<string>('1');
  const [fromUnit, setFromUnit] = useState<string>('kg');
  const [toUnit, setToUnit] = useState<string>('lb');
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const inputValue = parseFloat(value);
    if (isNaN(inputValue)) return;

    const fromFactor = units.find((u) => u.id === fromUnit)?.factor || 1;
    const toFactor = units.find((u) => u.id === toUnit)?.factor || 1;

    const kg = inputValue * fromFactor;
    const converted = kg / toFactor;

    setResult(converted);
  };

  const swapUnits = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
    if (result !== null) {
      setResult(null);
    }
  };

  const getUnitName = (id: string) => units.find((u) => u.id === id)?.name || id;

  return (
    <PageLayout maxWidth="wide">
      <div className="flex flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col gap-4 text-center md:text-left border-b border-gray-100 pb-10">
          <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-2 text-xs font-medium uppercase tracking-wider">
             <Link href="/unit" className="text-text-muted hover:text-text-main transition-colors">Unit</Link>
            <span className="text-gray-300">/</span>
            <span className="text-text-main">Weight</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-light tracking-tight text-text-main">Weight Converter</h1>
          <p className="text-text-muted text-lg font-light max-w-2xl leading-relaxed mx-auto md:mx-0">
             Convert mass and weight between metric and imperial units.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Input Section */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <Card className="flex flex-col gap-8 p-6 md:p-8">
                <div>
                   <label className="block text-sm font-medium text-text-main mb-2">Value</label>
                   <Input
                    type="number"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder="Enter value"
                    className="text-2xl font-light"
                  />
                </div>

                <div className="relative flex flex-col gap-4">
                      
                      <div className="relative">
                         <label className="block text-sm font-medium text-text-main mb-2">From</label>
                         <div className="relative">
                            <select
                              className="w-full appearance-none bg-gray-50 border border-border-subtle text-text-main rounded-lg py-3 px-4 pr-10 text-base focus:ring-1 focus:ring-black focus:border-black outline-none transition-all cursor-pointer hover:bg-gray-100"
                              value={fromUnit}
                              onChange={(e) => setFromUnit(e.target.value)}
                            >
                              {units.map((unit) => (
                                <option key={unit.id} value={unit.id}>
                                  {unit.name}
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
                          onClick={swapUnits}
                          className="w-10 h-10 bg-white border border-border-subtle rounded-full shadow-md flex items-center justify-center text-text-main hover:bg-gray-50 hover:scale-105 transition-all text-sm"
                          title="Swap units"
                        >
                           <span className="material-symbols-outlined">swap_vert</span>
                        </button>
                      </div>

                      <div className="relative">
                         <label className="block text-sm font-medium text-text-main mb-2">To</label>
                          <div className="relative">
                            <select
                              className="w-full appearance-none bg-gray-50 border border-border-subtle text-text-main rounded-lg py-3 px-4 pr-10 text-base focus:ring-1 focus:ring-black focus:border-black outline-none transition-all cursor-pointer hover:bg-gray-100"
                              value={toUnit}
                              onChange={(e) => setToUnit(e.target.value)}
                            >
                              {units.map((unit) => (
                                <option key={unit.id} value={unit.id}>
                                  {unit.name}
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
                    <span className="material-symbols-outlined text-gray-400 text-xl mt-0.5">scale</span>
                    <div>
                        <h4 className="text-sm font-medium text-text-main mb-1">Conversions</h4>
                        <div className="text-xs text-text-muted space-y-1 font-mono">
                           <p>1 kg ≈ 2.2046 lb</p>
                           <p>1 lb = 16 oz</p>
                        </div>
                    </div>
                </div>
            </div>
          </div>

          {/* Result Section */}
          <div className="lg:col-span-7 space-y-6">
             <Card className="flex flex-col justify-center items-center text-center p-8 md:p-12 min-h-[300px] border border-border-subtle">
                {result !== null ? (
                  <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 w-full">
                    <div className="text-sm font-medium text-text-muted uppercase tracking-wider mb-6">
                      Result
                    </div>
                    
                    <div className="flex flex-col items-center gap-1 mb-8">
                         <div className="text-xl text-text-muted font-light">
                             {parseFloat(value).toLocaleString()} {getUnitName(fromUnit)} =
                         </div>
                         <div className="text-5xl md:text-7xl font-light text-text-main tracking-tighter">
                             {result.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 4 })}
                         </div>
                         <div className="text-xl font-light text-text-main mt-1 opacity-60">
                             {getUnitName(toUnit)}
                         </div>
                    </div>
                  </div>
                ) : (
                   <div className="flex flex-col items-center justify-center text-center opacity-40">
                    <span className="material-symbols-outlined text-6xl text-gray-300 mb-4">balance</span>
                    <h3 className="text-xl font-light text-text-main mb-2">
                      Ready to Convert
                    </h3>
                    <p className="text-text-muted max-w-sm text-sm">
                      Enter mass value and units to calculate.
                    </p>
                  </div>
                )}
             </Card>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
