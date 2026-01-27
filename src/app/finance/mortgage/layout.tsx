import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '房贷计算器 - 在线计算房贷月供',
  description: '免费在线房贷计算器，支持等额本息和等额本金两种还款方式，计算月供、总利息和还款计划。',
  keywords: ['房贷计算器', '月供计算', '等额本息', '等额本金', '房贷利息', '还款计划'],
};

export default function MortgageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
