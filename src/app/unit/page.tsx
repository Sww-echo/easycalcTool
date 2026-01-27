'use client';

import Link from 'next/link';
import PageLayout from '@/components/ui/minimal/PageLayout';
import Card from '@/components/ui/minimal/Card';

const tools = [
  {
    name: 'Length Converter',
    description: 'Convert between meter, foot, inch, yard, mile.',
    href: '/unit/length',
    icon: '📏',
    features: ['Metric', 'Imperial', 'Distance'],
  },
  {
    name: 'Weight Converter',
    description: 'Convert between kilogram, pound, ounce, stone.',
    href: '/unit/weight',
    icon: '⚖️',
    features: ['Mass', 'Weight', 'Kitchen'],
  },
  {
    name: 'Temperature Converter',
    description: 'Convert between Celsius, Fahrenheit and Kelvin.',
    href: '/unit/temperature',
    icon: '🌡️',
    features: ['Celsius', 'Fahrenheit', 'Science'],
  },
];

export default function UnitPage() {
  return (
    <PageLayout maxWidth="wide">
      <div className="flex flex-col gap-12">
        {/* Header */}
        {/* Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-gray-200 pb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-text-muted">
              <Link href="/" className="hover:text-black transition-colors">Home</Link>
              <span className="text-gray-300">/</span>
              <span className="text-black">Unit</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-text-main">Unit Converter</h1>
            <p className="text-text-secondary text-lg max-w-xl leading-relaxed">
              Seamless conversion tools for measurements across systems.
            </p>
          </div>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <Link key={tool.href} href={tool.href} className="group block h-full">
               <Card className="h-full hover:border-gray-300 transition-all duration-300 group-hover:-translate-y-1">
                <div className="flex flex-col h-full">
                  <div className="mb-6 w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-2xl group-hover:bg-black group-hover:text-white transition-colors duration-300">
                    {tool.icon}
                  </div>
                  
                  <h2 className="text-xl font-medium text-text-main mb-2 flex items-center gap-2">
                    {tool.name}
                    <span className="material-symbols-outlined text-gray-300 text-sm group-hover:text-black transition-colors transform group-hover:translate-x-1">arrow_forward</span>
                  </h2>
                  <p className="text-text-muted text-sm leading-relaxed mb-6 flex-grow">
                    {tool.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-50">
                    {tool.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-2 py-1 bg-gray-50 text-text-muted text-[10px] uppercase tracking-wider font-medium rounded-md"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
