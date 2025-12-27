
import React from 'react';
import { AreaStats } from '../types';

interface Props {
  stats: AreaStats;
  locationName: string;
}

const StatsSection: React.FC<Props> = ({ stats, locationName }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {/* Hospitals Count Card */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-4">
          <div className="bg-blue-50 p-3 rounded-2xl text-blue-600">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z"></path>
            </svg>
          </div>
          <span className="text-gray-400 text-xs font-bold">إحصائيات محلية</span>
        </div>
        <div className="text-3xl font-black text-gray-900 mb-1">{stats.hospitalsCount}</div>
        <p className="text-sm text-gray-500 font-medium mb-1">مستشفى خاص</p>
        <p className="text-[10px] text-gray-400">داخل محافظة {locationName}</p>
      </div>

      {/* Centers Count Card */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-4">
          <div className="bg-purple-50 p-3 rounded-2xl text-purple-600">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3.005 3.005 0 013.75-2.906z"></path>
            </svg>
          </div>
          <span className="text-gray-400 text-xs font-bold">إحصائيات محلية</span>
        </div>
        <div className="text-3xl font-black text-gray-900 mb-1">{stats.centersCount}</div>
        <p className="text-sm text-gray-500 font-medium mb-1">مركز طبي متخصص</p>
        <p className="text-[10px] text-gray-400">داخل محافظة {locationName}</p>
      </div>

      {/* Hospital Percentage Card */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-4">
          <div className="bg-orange-50 p-3 rounded-2xl text-orange-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
            </svg>
          </div>
          <span className="text-orange-600 text-xs font-bold">{stats.hospitalPercentage.toFixed(1)}%</span>
        </div>
        <div className="text-2xl font-black text-gray-900 mb-2">حصة المستشفيات</div>
        <div className="w-full bg-gray-100 h-2 rounded-full mb-3 overflow-hidden">
          <div 
            className="bg-orange-500 h-full rounded-full transition-all duration-1000" 
            style={{ width: `${Math.min(stats.hospitalPercentage * 2, 100)}%` }}
          ></div>
        </div>
        <p className="text-[10px] text-gray-500 leading-relaxed font-medium">
          تمثل هذه المحافظة <span className="text-orange-600 font-bold">{stats.hospitalPercentage.toFixed(1)}%</span> من إجمالي المستشفيات الخاصة في الجمهورية.
        </p>
      </div>

      {/* Centers Percentage Card */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-4">
          <div className="bg-emerald-50 p-3 rounded-2xl text-emerald-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"></path>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"></path>
            </svg>
          </div>
          <span className="text-emerald-600 text-xs font-bold">{stats.centerPercentage.toFixed(1)}%</span>
        </div>
        <div className="text-2xl font-black text-gray-900 mb-2">حصة المراكز</div>
        <div className="w-full bg-gray-100 h-2 rounded-full mb-3 overflow-hidden">
          <div 
            className="bg-emerald-500 h-full rounded-full transition-all duration-1000" 
            style={{ width: `${Math.min(stats.centerPercentage * 2, 100)}%` }}
          ></div>
        </div>
        <p className="text-[10px] text-gray-500 leading-relaxed font-medium">
          تضم المحافظة <span className="text-emerald-600 font-bold">{stats.centerPercentage.toFixed(1)}%</span> من إجمالي مراكز الخدمات الطبية في الجمهورية.
        </p>
      </div>
    </div>
  );
};

export default StatsSection;
