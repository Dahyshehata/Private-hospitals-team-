
import React from 'react';
import { Facility } from '../types';

interface Props {
  facility: Facility;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onShare: (facility: Facility) => void;
  onViewDetails: (facility: Facility) => void;
}

const FacilityCard: React.FC<Props> = ({ facility, isFavorite, onToggleFavorite, onShare, onViewDetails }) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full">
      <div className="p-5 flex-grow cursor-pointer" onClick={() => onViewDetails(facility)}>
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider mb-2 ${
              facility.type === 'hospital' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
            }`}>
              {facility.type === 'hospital' ? 'مستشفى خاص' : 'مركز طبي خاص'}
            </span>
            <h3 className="text-lg font-bold text-gray-900 hover:text-emerald-600 transition-colors">{facility.name}</h3>
          </div>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(facility.id);
            }}
            className={`p-2 rounded-full transition-colors ${isFavorite ? 'text-red-500 bg-red-50' : 'text-gray-300 hover:bg-gray-50'}`}
          >
            <svg className="w-6 h-6" fill={isFavorite ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
            </svg>
          </button>
        </div>

        <div className="flex items-center gap-2 mb-3">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className={`w-4 h-4 ${i < Math.floor(facility.rating) ? 'fill-current' : 'text-gray-200 fill-current'}`} viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
              </svg>
            ))}
          </div>
          <span className="text-xs text-gray-500 font-medium">{facility.rating} تقييم</span>
        </div>

        <div className="space-y-3 mb-5">
          <div className="flex items-start gap-2">
            <svg className="w-4 h-4 text-emerald-600 mt-1 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
            <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">{facility.address}</p>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-emerald-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <p className="text-sm text-gray-600">{facility.hours}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-6">
          {facility.services.slice(0, 3).map((service, idx) => (
            <span key={idx} className="bg-gray-50 text-gray-600 px-2 py-1 rounded text-[10px] border border-gray-100">
              {service}
            </span>
          ))}
          {facility.services.length > 3 && (
            <span className="text-[10px] text-gray-400 self-center">+{facility.services.length - 3} المزيد</span>
          )}
        </div>
      </div>

      <div className="p-5 pt-0 grid grid-cols-2 gap-2">
        <button 
          onClick={() => onViewDetails(facility)}
          className="flex items-center justify-center bg-emerald-600 text-white px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-emerald-700 transition-colors"
        >
          التفاصيل
        </button>
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onShare(facility);
          }}
          className="flex items-center justify-center gap-2 bg-gray-50 text-gray-700 px-4 py-2.5 rounded-xl text-sm font-bold border border-gray-200 hover:bg-gray-100 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path>
          </svg>
          مشاركة
        </button>
      </div>
    </div>
  );
};

export default FacilityCard;
