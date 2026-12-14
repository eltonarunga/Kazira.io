import React from 'react';
import { LucideIcon } from 'lucide-react';

interface LegalPageLayoutProps {
  icon: LucideIcon;
  title: string;
  metaLabel: string;
  children: React.ReactNode;
}

const LegalPageLayout: React.FC<LegalPageLayoutProps> = ({
  icon: Icon,
  title,
  metaLabel,
  children,
}) => (
  <div className="min-h-screen bg-white py-16 px-4 sm:px-6 lg:px-8">
    <div className="max-w-4xl mx-auto bg-gray-50 rounded-2xl shadow-xl border border-gray-200 p-8 md:p-12">
      <div className="flex items-center space-x-4 mb-8">
        <Icon className="w-10 h-10 text-gold" />
        <h1 className="text-3xl md:text-4xl font-serif text-black">{title}</h1>
      </div>

      <div className="max-w-none text-black/70 space-y-6 font-light">
        <p className="text-sm text-black/40 font-mono tracking-wider uppercase">
          {metaLabel}
        </p>
        {children}
      </div>
    </div>
  </div>
);

export default LegalPageLayout;
