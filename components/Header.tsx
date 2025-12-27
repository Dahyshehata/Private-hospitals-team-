
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-600 p-2 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 leading-tight">صحتي مصر</h1>
            <p className="text-xs text-gray-500 font-medium">دليل المستشفيات والمراكز الطبية الخاصة</p>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-6">
          <button className="text-gray-600 hover:text-emerald-600 text-sm font-medium transition-colors">الرئيسية</button>
          <button className="text-gray-600 hover:text-emerald-600 text-sm font-medium transition-colors">حول التطبيق</button>
          <button className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-sm font-bold border border-emerald-100 hover:bg-emerald-100 transition-colors">
            اتصل بنا
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
