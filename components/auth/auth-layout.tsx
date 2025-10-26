import { ReactNode } from 'react';
import Link from 'next/link';
import { ChefHat } from 'lucide-react';

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle: string;
}

export function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-orange-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <Link href="/" className="flex items-center justify-center gap-2 mb-8">
            <div className="p-3 bg-teal-600 rounded-xl">
              <ChefHat className="h-8 w-8 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">AR Menu</span>
          </Link>
          <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
          <p className="mt-2 text-sm text-gray-600">{subtitle}</p>
        </div>
        
        <div className="bg-white py-8 px-6 shadow-xl rounded-xl border border-gray-200">
          {children}
        </div>
      </div>
    </div>
  );
}