import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="size-6 text-primary flex items-center justify-center">
            <span className="material-symbols-outlined font-bold text-xl">calculate</span>
          </div>
          <span className="font-semibold text-text-main">EasyCalc</span>
        </div>

        <div className="flex gap-8 text-sm text-text-secondary">
          <Link href="#" className="hover:text-primary transition-colors">Privacy</Link>
          <Link href="#" className="hover:text-primary transition-colors">Terms</Link>
          <Link href="#" className="hover:text-primary transition-colors">About</Link>
        </div>

        <div className="text-sm text-gray-400">
          © {new Date().getFullYear()} EasyCalc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
