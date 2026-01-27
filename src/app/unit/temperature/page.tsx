'use client';

import { useState } from 'react';
import Card from '@/components/ui/minimal/Card';
import Input from '@/components/ui/minimal/Input';
import Button from '@/components/ui/minimal/Button';
import PageLayout from '@/components/ui/minimal/PageLayout';
import Link from 'next/link';

type TempUnit = 'celsius' | 'fahrenheit' | 'kelvin';

export default function TemperatureConverter() {
  const [value, setValue] = useState<string>('0');
  const [fromUnit, setFromUnit] = useState<TempUnit>('celsius');
  const [results, setResults] = useState<{ celsius: number; fahrenheit: number; kelvin: number } | null>(null);

  const calculate = () => {
    const inputValue = parseFloat(value);
    if (isNaN(inputValue)) return;

    let celsius: number;

    // Convert to Celsius first
    switch (fromUnit) {
      case 'celsius':
        celsius = inputValue;
        break;
      case 'fahrenheit':
        celsius = (inputValue - 32) * 5 / 9;
        break;
      case 'kelvin':
        celsius = inputValue - 273.15;
        break;
    }

    // Then convert to all units
    setResults({
      celsius: celsius,
      fahrenheit: celsius * 9 / 5 + 32,
      kelvin: celsius + 273.15,
    });
  };

  return (
    <PageLayout maxWidth="wide">
      <div className="flex flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col gap-4 text-center md:text-left border-b border-gray-100 pb-10">
          <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-2 text-xs font-medium uppercase tracking-wider">
             <Link href="/unit" className="text-text-muted hover:text-text-main transition-colors">Unit</Link>
            <span className="text-gray-300">/</span>
            <span className="text-text-main">Temperature</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-light tracking-tight text-text-main">Temperature Converter</h1>
          <p className="text-text-muted text-lg font-light max-w-2xl leading-relaxed mx-auto md:mx-0">
             Convert temperature values between Celsius, Fahrenheit, and Kelvin scales.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Input Section */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <Card className="flex flex-col gap-8 p-6 md:p-8">
                <div>
                   <label className="block text-sm font-medium text-text-main mb-2">Temperature</label>
                   <Input
                    type="number"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder="Enter value"
                    className="text-2xl font-light"
                  />
                </div>

                <div>
                   <label className="block text-sm font-medium text-text-main mb-2">Unit</label>
                   <div className="relative">
                      <select
                        className="w-full appearance-none bg-gray-50 border border-border-subtle text-text-main rounded-lg py-3 px-4 pr-10 text-base focus:ring-1 focus:ring-black focus:border-black outline-none transition-all cursor-pointer hover:bg-gray-100"
                        value={fromUnit}
                        onChange={(e) => setFromUnit(e.target.value as TempUnit)}
                      >
                        <option value="celsius">Celsius (°C)</option>
                        <option value="fahrenheit">Fahrenheit (°F)</option>
                        <option value="kelvin">Kelvin (K)</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-text-muted">
                        <span className="material-symbols-outlined text-sm">expand_more</span>
                      </div>
                   </div>
                </div>
                
                <div className="flex flex-wrap gap-2">
                    {[
                      { label: 'Freezing H₂O', value: '0', unit: 'celsius' as TempUnit },
                      { label: 'Body Temp', value: '37', unit: 'celsius' as TempUnit },
                      { label: 'Boiling H₂O', value: '100', unit: 'celsius' as TempUnit },
                    ].map((temp) => (
                      <button
                        key={temp.label}
                        onClick={() => {
                          setValue(temp.value);
                          setFromUnit(temp.unit);
                        }}
                        className="px-3 py-1 text-xs bg-gray-50 border border-border-subtle text-text-muted hover:text-text-main rounded-full hover:bg-gray-100 transition-colors"
                      >
                        {temp.label}
                      </button>
                    ))}
                  </div>

                <div className="pt-2">
                   <Button onClick={calculate} className="w-full" size="lg">Convert</Button>
                </div>
            </Card>

             <div className="rounded-lg p-5 bg-gray-50 border border-gray-100">
                <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-gray-400 text-xl mt-0.5">thermostat</span>
                    <div>
                        <h4 className="text-sm font-medium text-text-main mb-1">Formulas</h4>
                        <div className="text-xs text-text-muted space-y-1 font-mono">
                           <p>°F = °C × 1.8 + 32</p>
                           <p>K = °C + 273.15</p>
                        </div>
                    </div>
                </div>
            </div>
          </div>

          {/* Result Section */}
          <div className="lg:col-span-7 space-y-4">
            {results ? (
               <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
                   {/* Celsius */}
                   <div className={`p-6 rounded-xl border transition-all flex justify-between items-center ${fromUnit === 'celsius' ? 'bg-black text-white border-black' : 'bg-white border-border-subtle'}`}>
                       <div>
                           <div className={`text-sm mb-1 ${fromUnit === 'celsius' ? 'text-gray-400' : 'text-text-muted'}`}>Celsius</div>
                           <div className="text-3xl font-light">{results.celsius.toFixed(2)} °C</div>
                       </div>
                       {fromUnit === 'celsius' && <span className="text-[10px] uppercase tracking-wider bg-white/20 px-2 py-1 rounded text-white">Input</span>}
                   </div>
                   
                   {/* Fahrenheit */}
                   <div className={`p-6 rounded-xl border transition-all flex justify-between items-center ${fromUnit === 'fahrenheit' ? 'bg-black text-white border-black' : 'bg-white border-border-subtle'}`}>
                       <div>
                           <div className={`text-sm mb-1 ${fromUnit === 'fahrenheit' ? 'text-gray-400' : 'text-text-muted'}`}>Fahrenheit</div>
                           <div className="text-3xl font-light">{results.fahrenheit.toFixed(2)} °F</div>
                       </div>
                       {fromUnit === 'fahrenheit' && <span className="text-[10px] uppercase tracking-wider bg-white/20 px-2 py-1 rounded text-white">Input</span>}
                   </div>
                   
                    {/* Kelvin */}
                   <div className={`p-6 rounded-xl border transition-all flex justify-between items-center ${fromUnit === 'kelvin' ? 'bg-black text-white border-black' : 'bg-white border-border-subtle'}`}>
                       <div>
                           <div className={`text-sm mb-1 ${fromUnit === 'kelvin' ? 'text-gray-400' : 'text-text-muted'}`}>Kelvin</div>
                           <div className="text-3xl font-light">{results.kelvin.toFixed(2)} K</div>
                       </div>
                       {fromUnit === 'kelvin' && <span className="text-[10px] uppercase tracking-wider bg-white/20 px-2 py-1 rounded text-white">Input</span>}
                   </div>
               </div>
            ) : (
                <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center p-8 bg-white rounded-xl border border-border-subtle border-dashed opacity-40">
                  <span className="material-symbols-outlined text-6xl text-gray-300 mb-4">thermostat</span>
                  <h3 className="text-xl font-light text-text-main mb-2">
                    Ready to Convert
                  </h3>
                  <p className="text-text-muted max-w-sm text-sm">
                    Enter temperature value to see results in all scales.
                  </p>
                </div>
            )}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
