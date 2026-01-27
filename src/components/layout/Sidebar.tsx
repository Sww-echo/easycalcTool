'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const categories = [
  {
    name: '金融计算',
    href: '/finance',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    tools: [
      { name: '房贷计算', href: '/finance/mortgage' },
      { name: '车贷计算', href: '/finance/car-loan' },
      { name: '利息计算', href: '/finance/interest' },
      { name: '投资收益', href: '/finance/investment' },
    ],
  },
  {
    name: '汇率换算',
    href: '/currency',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </svg>
    ),
    tools: [
      { name: '汇率换算', href: '/currency/exchange' },
    ],
  },
  {
    name: '单位转换',
    href: '/unit',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    tools: [
      { name: '长度换算', href: '/unit/length' },
      { name: '重量换算', href: '/unit/weight' },
      { name: '温度换算', href: '/unit/temperature' },
    ],
  },
  {
    name: '生活工具',
    href: '/life',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    tools: [
      { name: 'BMI指数', href: '/life/bmi' },
      { name: '年龄计算', href: '/life/age' },
      { name: '日期计算', href: '/life/date' },
    ],
  },
  {
    name: '数学计算',
    href: '/math',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    tools: [
      { name: '百分比', href: '/math/percentage' },
      { name: '科学计算', href: '/math/scientific' },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(href + '/');
  };

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:left-0 bg-white border-r border-border-subtle">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 h-16 border-b border-border-subtle">
        <div className="size-8 bg-black rounded-lg flex items-center justify-center text-white shadow-sm">
           <span className="material-symbols-outlined text-[20px]">calculate</span>
        </div>
        <span className="text-lg font-bold tracking-tight text-text-main">EasyCalc</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-6 px-4">
        <div className="space-y-1">
          {categories.map((category) => {
            const active = isActive(category.href);
            return (
              <div key={category.href} className="mb-4">
                 {/* Category Header - Clickable */}
                 <Link
                   href={category.href}
                   className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 group ${
                      active ? 'text-black' : 'text-text-muted hover:text-black hover:bg-gray-50'
                   }`}
                 >
                    <span className={`transition-colors ${active ? 'text-black' : 'text-gray-400 group-hover:text-black'}`}>
                      {category.icon}
                    </span>
                    {category.name}
                 </Link>

                {/* Sub tools - Always show if active, or minimal indicator */}
                {active && (
                  <div className="mt-1 ml-4 pl-4 border-l border-gray-100 space-y-0.5">
                    {category.tools.map((tool) => (
                      <Link
                        key={tool.href}
                        href={tool.href}
                        className={`block px-3 py-1.5 rounded-md text-sm transition-colors ${
                          pathname === tool.href
                            ? 'text-black font-semibold bg-gray-50'
                            : 'text-text-muted hover:text-black hover:bg-gray-50/50'
                        }`}
                      >
                        {tool.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-border-subtle bg-gray-50/30">
        <p className="text-xs text-text-muted">
          v2.0.0 &copy; {new Date().getFullYear()}
        </p>
      </div>
    </aside>
  );
}
