import React from 'react';
import { Mic, BarChart3 } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <BarChart3 className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">SalesIQ</span>
        </div>
        <nav className="hidden md:flex space-x-8 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-indigo-600 transition-colors">Dashboard</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">Coaching</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">Team</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">Settings</a>
        </nav>
        <div className="flex items-center space-x-4">
          <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-semibold text-sm">
            JD
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;