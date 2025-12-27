
import React from 'react';
import { Facility } from '../types';

interface Props {
  facility: Facility;
  onBack: () => void;
  onToggleFavorite: (id: string) => void;
  isFavorite: boolean;
  onShare: (facility: Facility) => void;
}

const FacilityDetailsPage: React.FC<Props> = ({ facility, onBack, onToggleFavorite, isFavorite, onShare }) => {
  return (
    <div className="animate-in slide-in-from-left duration-300">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-emerald-600 font-bold mb-6 hover:translate-x-1 transition-transform"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m7 7l-7-7 7-7"></path>
        </svg>
        العودة للنتائج
      </button>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden mb-8">
        {/* Header Hero */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-700 p-8 md:p-12 text-white relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 bg-white/20 backdrop-blur-md`}>
                {facility.type === 'hospital' ? 'مستشفى خاص' : 'مركز طبي خاص'}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">{facility.name}</h1>
              <div className="flex items-center gap-3">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className={`w-5 h-5 ${i < Math.floor(facility.rating) ? 'fill-current' : 'text-white/30 fill-current'}`} viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                    </svg>
                  ))}
                </div>
                <span className="font-bold">{facility.rating} / 5</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => onToggleFavorite(facility.id)}
                className={`p-3 rounded-2xl backdrop-blur-md transition-all ${isFavorite ? 'bg-red-500 text-white' : 'bg-white/10 hover:bg-white/20'}`}
              >
                <svg className="w-6 h-6" fill={isFavorite ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                </svg>
              </button>
              <button 
                onClick={() => onShare(facility)}
                className="p-3 bg-white/10 backdrop-blur-md rounded-2xl hover:bg-white/20 transition-all"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-8 md:p-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Side: Info */}
          <div className="lg:col-span-2 space-y-10">
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4 border-r-4 border-emerald-500 pr-3">نظرة عامة والخدمات</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {facility.services.map((service, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                    <div className="bg-emerald-100 text-emerald-600 p-2 rounded-lg">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                      </svg>
                    </div>
                    <span className="text-gray-700 font-medium">{service}</span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4 border-r-4 border-emerald-500 pr-3">الموقع الجغرافي</h2>
              <p className="text-gray-600 mb-6 leading-relaxed flex items-start gap-2">
                <svg className="w-5 h-5 text-emerald-600 mt-1 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                </svg>
                {facility.address}
              </p>
              <div className="w-full h-[300px] rounded-3xl overflow-hidden border border-gray-100 bg-gray-100 flex items-center justify-center text-gray-400">
                {/* For simplicity we use an iframe or just link out, but here we can show static map or placeholder */}
                <a 
                  href={facility.mapUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-3 hover:text-emerald-600 transition-colors"
                >
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path>
                  </svg>
                  <span className="font-bold">فتح الموقع في خرائط جوجل</span>
                </a>
              </div>
            </section>
          </div>

          {/* Right Side: Sidebar */}
          <div className="space-y-6">
            <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                ساعات العمل
              </h3>
              <p className="text-gray-700 font-medium bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                {facility.hours || 'متاح على مدار 24 ساعة'}
              </p>
            </div>

            <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100">
              <h3 className="font-bold text-emerald-900 mb-4">هل تحتاج مساعدة؟</h3>
              <p className="text-emerald-700 text-sm mb-6">يمكنك التواصل مباشرة مع المنشأة للحجز أو الاستفسار عن التخصصات المتاحة.</p>
              <button className="w-full bg-emerald-600 text-white font-bold py-3 rounded-xl hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200">
                اتصل الآن
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacilityDetailsPage;
