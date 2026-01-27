'use client';

import { useState } from 'react';
import PageLayout from '@/components/ui/minimal/PageLayout';
import Link from 'next/link';

export default function ScientificCalculator() {
  const [display, setDisplay] = useState<string>('0');
  const [memory, setMemory] = useState<number>(0);
  const [isRadians, setIsRadians] = useState<boolean>(true);
  const [history, setHistory] = useState<string>('');

  const handleNumber = (num: string) => {
    setDisplay((prev) => (prev === '0' || prev === 'Error' ? num : prev + num));
  };

  const handleOperator = (op: string) => {
    setDisplay((prev) => prev + op);
  };

  const handleClear = () => {
    setDisplay('0');
    setHistory('');
  };

  const handleBackspace = () => {
    setDisplay((prev) => (prev.length > 1 ? prev.slice(0, -1) : '0'));
  };

  const handleFunction = (fn: string) => {
    try {
      const value = parseFloat(display);
      let result: number;

      switch (fn) {
        case 'sin':
          result = isRadians ? Math.sin(value) : Math.sin((value * Math.PI) / 180);
          break;
        case 'cos':
          result = isRadians ? Math.cos(value) : Math.cos((value * Math.PI) / 180);
          break;
        case 'tan':
          result = isRadians ? Math.tan(value) : Math.tan((value * Math.PI) / 180);
          break;
        case 'asin':
          result = isRadians ? Math.asin(value) : (Math.asin(value) * 180) / Math.PI;
          break;
        case 'acos':
          result = isRadians ? Math.acos(value) : (Math.acos(value) * 180) / Math.PI;
          break;
        case 'atan':
          result = isRadians ? Math.atan(value) : (Math.atan(value) * 180) / Math.PI;
          break;
        case 'log':
          result = Math.log10(value);
          break;
        case 'ln':
          result = Math.log(value);
          break;
        case 'sqrt':
          result = Math.sqrt(value);
          break;
        case 'cbrt':
          result = Math.cbrt(value);
          break;
        case 'square':
          result = value * value;
          break;
        case 'cube':
          result = value * value * value;
          break;
        case 'inv':
          result = 1 / value;
          break;
        case 'abs':
          result = Math.abs(value);
          break;
        case 'exp':
          result = Math.exp(value);
          break;
        case 'factorial':
          result = factorial(value);
          break;
        default:
          return;
      }

      if (!isFinite(result) || isNaN(result)) {
        setDisplay('Error');
      } else {
        const formatted = parseFloat(result.toFixed(10)).toString();
        setDisplay(formatted);
        setHistory(`${fn}(${value}) =`);
      }
    } catch {
      setDisplay('Error');
    }
  };

  const factorial = (n: number): number => {
    if (n < 0) return NaN;
    if (n === 0 || n === 1) return 1;
    if (n > 170) return Infinity;
    let result = 1;
    for (let i = 2; i <= n; i++) {
      result *= i;
    }
    return result;
  };

  const handleConstant = (constant: string) => {
    switch (constant) {
      case 'pi':
        setDisplay(Math.PI.toString());
        break;
      case 'e':
        setDisplay(Math.E.toString());
        break;
    }
  };

  const handleEquals = () => {
    try {
      let expression = display
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/\^/g, '**');

      // Note: Use a safer math parser in production
      // eslint-disable-next-line no-new-func
      const result = new Function('return ' + expression)();

      if (!isFinite(result) || isNaN(result)) {
         setDisplay('Error');
      } else {
         setHistory(display + ' =');
         setDisplay(parseFloat(result.toFixed(10)).toString());
      }
    } catch {
      setDisplay('Error');
    }
  };

  const handleMemory = (action: string) => {
    const value = parseFloat(display);
    switch (action) {
      case 'MC':
        setMemory(0);
        break;
      case 'MR':
        setDisplay(memory.toString());
        break;
      case 'M+':
        setMemory(memory + value);
        break;
      case 'M-':
        setMemory(memory - value);
        break;
    }
  };

  const CalcButton = ({ children, onClick, variant = 'default', className = '' }: { children: React.ReactNode, onClick: () => void, variant?: 'default' | 'primary' | 'secondary' | 'accent' | 'danger', className?: string }) => {
    const variants = {
      default: "bg-white border border-gray-100 text-text-main hover:bg-gray-50 active:bg-gray-100",
      primary: "bg-black text-white border border-black hover:bg-gray-900 active:bg-gray-800",
      secondary: "bg-gray-50 border border-gray-200 text-text-main hover:bg-gray-100 active:bg-gray-200", 
      accent: "bg-gray-50 border border-gray-100 text-text-main font-medium hover:bg-gray-100 active:bg-gray-200",
      danger: "bg-white border border-rose-100 text-rose-500 hover:bg-rose-50 active:bg-rose-100"
    };

    return (
      <button
        onClick={onClick}
        className={`h-12 w-full rounded-xl text-sm transition-all duration-200 shadow-sm ${variants[variant]} ${className}`}
      >
        {children}
      </button>
    );
  };

  return (
    <PageLayout maxWidth="wide">
      <div className="flex flex-col gap-8 md:gap-12">
        {/* Header */}
        <div className="flex flex-col gap-4 text-center md:text-left border-b border-gray-100 pb-8">
          <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-2 text-xs font-medium uppercase tracking-wider">
            <Link href="/math" className="text-text-muted hover:text-text-main transition-colors">Math</Link>
            <span className="text-gray-300">/</span>
            <span className="text-text-main">Scientific Calculator</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-light tracking-tight text-text-main">Scientific Calculator</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Calculator Interface */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-2xl p-4 md:p-8 border border-border-subtle shadow-xl shadow-gray-100/50">
              {/* Display */}
              <div className="bg-gray-50 p-6 rounded-2xl mb-6 border border-gray-100 inner-shadow">
                <div className="text-right text-sm text-text-muted h-6 font-mono mb-1">
                  {history}
                </div>
                <div className="text-right text-4xl md:text-5xl font-light text-text-main font-mono overflow-x-auto tracking-tight">
                  {display}
                </div>
              </div>

              {/* Controls Bar */}
              <div className="flex justify-between items-center mb-6 px-1">
                <div className="flex gap-1 bg-gray-50 p-1 rounded-lg border border-gray-100">
                  <button
                    onClick={() => setIsRadians(true)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                      isRadians
                        ? 'bg-white text-text-main shadow-sm border border-gray-200'
                        : 'text-text-muted hover:text-text-main'
                    }`}
                  >
                    RAD
                  </button>
                  <button
                    onClick={() => setIsRadians(false)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                      !isRadians
                         ? 'bg-white text-text-main shadow-sm border border-gray-200'
                        : 'text-text-muted hover:text-text-main'
                    }`}
                  >
                    DEG
                  </button>
                </div>
                <div className="text-xs font-mono text-text-muted bg-gray-50 border border-gray-100 px-3 py-1.5 rounded-lg">
                  Mem: {memory !== 0 ? memory.toFixed(4) : 'Empty'}
                </div>
              </div>

              {/* Buttons Grid */}
              <div className="grid grid-cols-5 gap-2 md:gap-3">
                {/* Row 1 - Memory & Clear */}
                <CalcButton onClick={() => handleMemory('MC')} variant="secondary" className="text-xs">MC</CalcButton>
                <CalcButton onClick={() => handleMemory('MR')} variant="secondary" className="text-xs">MR</CalcButton>
                <CalcButton onClick={() => handleMemory('M+')} variant="secondary" className="text-xs">M+</CalcButton>
                <CalcButton onClick={() => handleMemory('M-')} variant="secondary" className="text-xs">M-</CalcButton>
                <CalcButton onClick={handleClear} variant="danger">AC</CalcButton>

                {/* Row 2 - Trig & Log */}
                <CalcButton onClick={() => handleFunction('sin')} variant="accent">sin</CalcButton>
                <CalcButton onClick={() => handleFunction('cos')} variant="accent">cos</CalcButton>
                <CalcButton onClick={() => handleFunction('tan')} variant="accent">tan</CalcButton>
                <CalcButton onClick={() => handleFunction('log')} variant="accent">log</CalcButton>
                <CalcButton onClick={() => handleFunction('ln')} variant="accent">ln</CalcButton>

                {/* Row 3 - Inverse Trig & Roots */}
                <CalcButton onClick={() => handleFunction('asin')} variant="accent" className="text-xs">sin⁻¹</CalcButton>
                <CalcButton onClick={() => handleFunction('acos')} variant="accent" className="text-xs">cos⁻¹</CalcButton>
                <CalcButton onClick={() => handleFunction('atan')} variant="accent" className="text-xs">tan⁻¹</CalcButton>
                <CalcButton onClick={() => handleFunction('sqrt')} variant="accent">√</CalcButton>
                <CalcButton onClick={() => handleFunction('cbrt')} variant="accent">∛</CalcButton>

                {/* Row 4 - Constants & Powers */}
                <CalcButton onClick={() => handleConstant('pi')} variant="secondary">π</CalcButton>
                <CalcButton onClick={() => handleConstant('e')} variant="secondary">e</CalcButton>
                <CalcButton onClick={() => handleFunction('square')} variant="accent">x²</CalcButton>
                <CalcButton onClick={() => handleOperator('^')} variant="accent">xʸ</CalcButton>
                <CalcButton onClick={() => handleFunction('factorial')} variant="accent">n!</CalcButton>

                {/* Row 5 - Numbers & Div */}
                <CalcButton onClick={() => handleOperator('(')} variant="secondary">(</CalcButton>
                <CalcButton onClick={() => handleNumber('7')}>7</CalcButton>
                <CalcButton onClick={() => handleNumber('8')}>8</CalcButton>
                <CalcButton onClick={() => handleNumber('9')}>9</CalcButton>
                <CalcButton onClick={() => handleOperator('÷')} variant="primary" className="bg-gray-900 border-gray-900">÷</CalcButton>

                {/* Row 6 - Numbers & Mult */}
                <CalcButton onClick={() => handleOperator(')')} variant="secondary">)</CalcButton>
                <CalcButton onClick={() => handleNumber('4')}>4</CalcButton>
                <CalcButton onClick={() => handleNumber('5')}>5</CalcButton>
                <CalcButton onClick={() => handleNumber('6')}>6</CalcButton>
                <CalcButton onClick={() => handleOperator('×')} variant="primary" className="bg-gray-900 border-gray-900">×</CalcButton>

                {/* Row 7 - Numbers & Sub */}
                <CalcButton onClick={() => handleFunction('inv')} variant="accent">1/x</CalcButton>
                <CalcButton onClick={() => handleNumber('1')}>1</CalcButton>
                <CalcButton onClick={() => handleNumber('2')}>2</CalcButton>
                <CalcButton onClick={() => handleNumber('3')}>3</CalcButton>
                <CalcButton onClick={() => handleOperator('-')} variant="primary" className="bg-gray-900 border-gray-900">−</CalcButton>

                {/* Row 8 - Zero & Add & Equals */}
                <CalcButton onClick={handleBackspace} variant="secondary">⌫</CalcButton>
                <CalcButton onClick={() => handleNumber('0')}>0</CalcButton>
                <CalcButton onClick={() => handleNumber('.')}>.</CalcButton>
                <CalcButton onClick={handleEquals} variant="primary" className="bg-black border-black shadow-lg shadow-gray-200">=</CalcButton>
                <CalcButton onClick={() => handleOperator('+')} variant="primary" className="bg-gray-900 border-gray-900">+</CalcButton>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-border-subtle shadow-sm">
              <h3 className="font-semibold text-text-main mb-4 text-sm uppercase tracking-wider">
               Keyboard Shortcuts
              </h3>
              <div className="space-y-3 text-sm text-text-muted">
                <div className="flex justify-between items-center pb-2 border-b border-gray-50">
                  <span>Trigonometry</span>
                  <span className="font-mono bg-gray-50 px-2 py-0.5 rounded textxs text-text-main border border-gray-100">sin, cos, tan</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-gray-50">
                  <span>Logarithms</span>
                  <span className="font-mono bg-gray-50 px-2 py-0.5 rounded textxs text-text-main border border-gray-100">log, ln</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-gray-50">
                  <span>Power & Root</span>
                  <span className="font-mono bg-gray-50 px-2 py-0.5 rounded textxs text-text-main border border-gray-100">x², √, xʸ</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Constants</span>
                  <span className="font-mono bg-gray-50 px-2 py-0.5 rounded textxs text-text-main border border-gray-100">π, e</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
               <div className="flex items-start gap-3">
                 <span className="material-symbols-outlined text-gray-400 text-xl mt-0.5">help</span>
                 <div>
                    <h3 className="font-semibold text-text-main mb-2 text-sm">Memory Functions</h3>
                    <p className="text-xs text-text-muted leading-relaxed">
                        Use <span className="font-bold text-gray-700">M+</span> and <span className="font-bold text-gray-700">M-</span> to add/subtract from the stored value. <span className="font-bold text-gray-700">MR</span> recalls the value, and <span className="font-bold text-gray-700">MC</span> clears it.
                    </p>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
