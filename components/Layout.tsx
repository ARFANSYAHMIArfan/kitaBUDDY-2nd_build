import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  onBack?: () => void;
  title?: string;
  showHomeIcon?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, onBack, title }) => {
  return (
    <div className="min-h-screen p-4 md:p-8 max-w-md mx-auto relative">
      <div className="bg-paper min-h-[90vh] rounded-3xl shadow-2xl border-8 border-white overflow-hidden relative">
        {/* Header */}
        <div className="bg-kraft p-4 flex items-center gap-4 border-b-4 border-dashed border-coffee/20 sticky top-0 z-50">
          {onBack && (
            <button 
              onClick={onBack}
              className="bg-white p-2 rounded-full border-2 border-coffee hover:bg-amber-100 transition-colors shadow-md"
            >
              <ArrowLeft size={24} className="text-coffee" />
            </button>
          )}
          {title && (
            <h1 className="font-hand text-3xl text-coffee font-bold flex-1 text-center pr-10">
              {title}
            </h1>
          )}
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)] pb-24">
          {children}
        </div>

        {/* Decorative elements */}
        <div className="absolute bottom-4 right-4 opacity-10 pointer-events-none">
          <img src="https://picsum.photos/seed/school/100/100" alt="decoration" className="rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default Layout;
