
import React from 'react';
import { SearchResult } from '../types';

interface Props {
  data: SearchResult;
  governorate: string;
}

const ReportView: React.FC<Props> = ({ data, governorate }) => {
  const today = new Date().toLocaleDateString('ar-EG', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const hospitals = data.facilities.filter(f => f.type === 'hospital');
  const centers = data.facilities.filter(f => f.type === 'medical_center');

  return (
    <div id="pdf-report-content" className="pdf-source-container bg-white text-black p-10 font-sans" dir="rtl">
      {/* Header */}
      <div className="border-b-4 border-emerald-700 pb-6 mb-8 flex justify-between items-center" style={{ borderBottom: '4px solid #047857' }}>
        <div>
          <h1 className="text-3xl font-bold text-emerald-900 mb-1">صحتي مصر | Sehaty Misr</h1>
          <p className="text-gray-600 font-bold">تقرير المنشآت الطبية الخاصة - محافظة {governorate}</p>
        </div>
        <div className="text-left" style={{ textAlign: 'left' }}>
          <p className="text-xs text-gray-400 font-bold">تاريخ الإصدار</p>
          <p className="text-sm font-bold">{today}</p>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="flex gap-4 mb-8" style={{ display: 'flex', gap: '16px' }}>
        <div className="flex-1 p-4 rounded-2xl border" style={{ flex: 1, padding: '16px', borderRadius: '16px', border: '1px solid #e5e7eb', backgroundColor: '#f0f9ff' }}>
          <p className="text-xs text-blue-600 font-bold mb-1">المستشفيات الخاصة</p>
          <p className="text-2xl font-black text-blue-900">{data.stats.hospitalsCount}</p>
          <p className="text-[10px] text-blue-700 mt-1">نسبة {data.stats.hospitalPercentage.toFixed(2)}% من الجمهورية</p>
        </div>
        <div className="flex-1 p-4 rounded-2xl border" style={{ flex: 1, padding: '16px', borderRadius: '16px', border: '1px solid #e5e7eb', backgroundColor: '#f5f3ff' }}>
          <p className="text-xs text-purple-600 font-bold mb-1">المراكز الطبية</p>
          <p className="text-2xl font-black text-purple-900">{data.stats.centersCount}</p>
          <p className="text-[10px] text-purple-700 mt-1">نسبة {data.stats.centerPercentage.toFixed(2)}% من الجمهورية</p>
        </div>
      </div>

      {/* Description */}
      <div className="mb-8 p-4 bg-gray-50 rounded-xl border-r-4 border-emerald-500" style={{ backgroundColor: '#f9fafb', borderRight: '4px solid #10b981' }}>
        <p className="text-xs text-gray-700 leading-relaxed italic">{data.description}</p>
      </div>

      {/* Tables Area */}
      <div className="space-y-8">
        {/* Hospitals */}
        <div>
          <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
            <span style={{ width: '4px', height: '16px', backgroundColor: '#2563eb', display: 'inline-block' }}></span>
            المستشفيات الخاصة المعتمدة
          </h3>
          <table className="w-full border-collapse text-[10px]" style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#f3f4f6' }}>
                <th className="border border-gray-300 p-2 text-right">الاسم</th>
                <th className="border border-gray-300 p-2 text-right">العنوان</th>
                <th className="border border-gray-300 p-2 text-right">الخدمات</th>
                <th className="border border-gray-300 p-2 text-center">التقييم</th>
              </tr>
            </thead>
            <tbody>
              {hospitals.map(f => (
                <tr key={f.id}>
                  <td className="border border-gray-300 p-2 font-bold">{f.name}</td>
                  <td className="border border-gray-300 p-2 text-gray-600">{f.address}</td>
                  <td className="border border-gray-300 p-2 text-gray-600">{f.services.join(', ')}</td>
                  <td className="border border-gray-300 p-2 text-center font-bold text-emerald-700">{f.rating}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {hospitals.length === 0 && <p className="text-[10px] text-gray-400 mt-2">لا يوجد مستشفيات مسجلة.</p>}
        </div>

        {/* Centers */}
        <div>
          <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
            <span style={{ width: '4px', height: '16px', backgroundColor: '#9333ea', display: 'inline-block' }}></span>
            المراكز الطبية المتخصصة
          </h3>
          <table className="w-full border-collapse text-[10px]" style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#f3f4f6' }}>
                <th className="border border-gray-300 p-2 text-right">الاسم</th>
                <th className="border border-gray-300 p-2 text-right">العنوان</th>
                <th className="border border-gray-300 p-2 text-right">الخدمات</th>
                <th className="border border-gray-300 p-2 text-center">التقييم</th>
              </tr>
            </thead>
            <tbody>
              {centers.map(f => (
                <tr key={f.id}>
                  <td className="border border-gray-300 p-2 font-bold">{f.name}</td>
                  <td className="border border-gray-300 p-2 text-gray-600">{f.address}</td>
                  <td className="border border-gray-300 p-2 text-gray-600">{f.services.join(', ')}</td>
                  <td className="border border-gray-300 p-2 text-center font-bold text-emerald-700">{f.rating}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {centers.length === 0 && <p className="text-[10px] text-gray-400 mt-2">لا يوجد مراكز طبية مسجلة.</p>}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-12 pt-4 border-t border-gray-100 text-center">
        <p className="text-[8px] text-gray-400 font-bold uppercase tracking-widest">Digital Health Report - Sehaty Misr Platform</p>
      </div>
    </div>
  );
};

export default ReportView;
