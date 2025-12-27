
import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import StatsSection from './components/StatsSection';
import FacilityCard from './components/FacilityCard';
import MapComponent from './components/MapComponent';
import FacilityDetailsPage from './components/FacilityDetailsPage';
import ReportView from './components/ReportView';
import { GOVERNORATES } from './constants';
import { SearchResult, Facility } from './types';
import { searchMedicalFacilities } from './services/geminiService';

declare const html2pdf: any;

const App: React.FC = () => {
  const [governorate, setGovernorate] = useState('القاهرة');
  const [keyword, setKeyword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [data, setData] = useState<SearchResult | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | undefined>();
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [currentPage, setCurrentPage] = useState<'home' | 'details'>('home');
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);

  // Load favorites from local storage
  useEffect(() => {
    const saved = localStorage.getItem('sehaty_favorites');
    if (saved) setFavorites(JSON.parse(saved));

    // Get user location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        (err) => console.log('Geolocation disabled', err)
      );
    }
  }, []);

  const handleSearch = useCallback(async () => {
    setIsLoading(true);
    setCurrentPage('home');
    try {
      const result = await searchMedicalFacilities(governorate, keyword, userLocation);
      setData(result);
    } catch (error) {
      console.error('Search failed', error);
      alert('حدث خطأ أثناء البحث. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsLoading(false);
    }
  }, [governorate, keyword, userLocation]);

  // Initial search on mount
  useEffect(() => {
    handleSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleFavorite = (id: string) => {
    const newFavorites = favorites.includes(id) 
      ? favorites.filter(fid => fid !== id)
      : [...favorites, id];
    setFavorites(newFavorites);
    localStorage.setItem('sehaty_favorites', JSON.stringify(newFavorites));
  };

  const handleShare = (facility: Facility) => {
    const shareText = `تحقق من ${facility.name} في ${facility.address}. خدماتهم تشمل: ${facility.services.join(', ')}. الموقع: ${facility.mapUrl}`;
    if (navigator.share) {
      navigator.share({
        title: facility.name,
        text: shareText,
        url: facility.mapUrl
      });
    } else {
      navigator.clipboard.writeText(shareText);
      alert('تم نسخ تفاصيل المنشأة إلى الحافظة!');
    }
  };

  const handleViewDetails = (facility: Facility) => {
    setSelectedFacility(facility);
    setCurrentPage('details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setSelectedFacility(null);
  };

  const handleExportPDF = async () => {
    const element = document.getElementById('pdf-report-content');
    if (!element) {
      alert('عذراً، لم نتمكن من العثور على محتوى التقرير. يرجى إعادة البحث ثم المحاولة.');
      return;
    }

    setIsExporting(true);
    
    // Preparation: Make it temporarily visible for capture engine
    element.style.visibility = 'visible';
    element.style.position = 'static';
    element.style.left = '0';

    const opt = {
      margin: [10, 10],
      filename: `Sehaty_Report_${governorate}.pdf`,
      image: { type: 'jpeg', quality: 1 },
      html2canvas: { 
        scale: 2, 
        useCORS: true, 
        logging: false,
        letterRendering: true,
        backgroundColor: '#ffffff'
      },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    try {
      // Adding a tiny delay to let the DOM settle
      await new Promise(r => setTimeout(r, 100));
      await html2pdf().from(element).set(opt).save();
    } catch (error) {
      console.error('PDF Export failed', error);
      alert('فشل تصدير الملف. يرجى المحاولة مرة أخرى.');
    } finally {
      // Restore hidden state
      element.style.visibility = 'hidden';
      element.style.position = 'absolute';
      element.style.left = '-9999px';
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen pb-12">
      <div className="no-print">
        <Header />
      </div>
      
      {/* Off-screen Report - Always rendered when data is available for capture */}
      {data && <ReportView data={data} governorate={governorate} />}

      <main className="max-w-7xl mx-auto px-4 mt-8 no-print">
        {currentPage === 'home' ? (
          <>
            {/* Search Bar Section */}
            <section className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">ابحث عن أفضل رعاية طبية في مصر</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-600 block mr-1">المحافظة</label>
                  <select 
                    value={governorate}
                    onChange={(e) => setGovernorate(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none appearance-none cursor-pointer font-bold"
                  >
                    {GOVERNORATES.map(gov => <option key={gov} value={gov}>{gov}</option>)}
                  </select>
                </div>
                
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-600 block mr-1">تصفية النتائج (اسم أو منطقة)</label>
                  <input 
                    type="text" 
                    placeholder="مثال: مدينة نصر أو مستشفى الصفا"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>

                <div className="flex items-end">
                  <button 
                    onClick={handleSearch}
                    disabled={isLoading}
                    className="w-full bg-emerald-600 text-white font-bold py-3.5 rounded-xl hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg shadow-emerald-100"
                  >
                    {isLoading ? (
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                        </svg>
                        تحديث البيانات
                      </>
                    )}
                  </button>
                </div>
              </div>
            </section>

            {data && !isLoading && (
              <>
                <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">إحصائيات محافظة {governorate}</h2>
                    <p className="text-gray-500 mt-1 max-w-2xl text-sm leading-relaxed">{data.description}</p>
                  </div>
                  <button 
                    onClick={handleExportPDF}
                    disabled={isExporting}
                    className="bg-emerald-800 text-white px-8 py-3.5 rounded-2xl text-sm font-black flex items-center gap-3 hover:bg-emerald-900 transition-all active:scale-95 shadow-xl shadow-emerald-100/50 disabled:opacity-50"
                  >
                    {isExporting ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        جاري معالجة الملف...
                      </>
                    ) : (
                      <>
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                        </svg>
                        تنزيل تقرير PDF
                      </>
                    )}
                  </button>
                </div>

                <StatsSection stats={data.stats} locationName={governorate} />

                <div className="mb-6 flex items-center justify-between mt-12">
                  <h2 className="text-2xl font-bold text-gray-900">أهم المنشآت الطبية في {governorate}</h2>
                  
                  <div className="flex items-center bg-white border border-gray-200 rounded-xl p-1 shadow-sm">
                    <button 
                      onClick={() => setViewMode('list')}
                      className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-colors ${viewMode === 'list' ? 'bg-emerald-600 text-white' : 'text-gray-500 hover:bg-gray-50'}`}
                    >
                      قائمة
                    </button>
                    <button 
                      onClick={() => setViewMode('map')}
                      className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-colors ${viewMode === 'map' ? 'bg-emerald-600 text-white' : 'text-gray-500 hover:bg-gray-50'}`}
                    >
                      خريطة
                    </button>
                  </div>
                </div>

                {viewMode === 'list' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {data.facilities.map((facility) => (
                      <FacilityCard 
                        key={facility.id} 
                        facility={facility} 
                        isFavorite={favorites.includes(facility.id)}
                        onToggleFavorite={toggleFavorite}
                        onShare={handleShare}
                        onViewDetails={handleViewDetails}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="animate-in fade-in duration-500">
                    <MapComponent facilities={data.facilities} />
                  </div>
                )}
                
                {data.facilities.length === 0 && (
                  <div className="bg-gray-100 rounded-3xl p-12 text-center border-2 border-dashed border-gray-200">
                    <p className="text-gray-500 text-lg font-medium">لم نجد أي منشآت مطابقة لبحثك في هذا النطاق.</p>
                  </div>
                )}
              </>
            )}

            {!data && !isLoading && (
              <div className="flex flex-col items-center justify-center py-20 opacity-40">
                <svg className="w-24 h-24 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                </svg>
                <p className="text-xl font-medium mt-4">اختر المحافظة لبدء عرض الخريطة الصحية</p>
              </div>
            )}

            {isLoading && (
              <div className="flex flex-col items-center justify-center py-32">
                <div className="relative w-20 h-20 mb-6">
                   <div className="absolute inset-0 border-4 border-emerald-100 rounded-full"></div>
                   <div className="absolute inset-0 border-4 border-emerald-500 rounded-full border-t-transparent animate-spin"></div>
                </div>
                <p className="text-gray-600 font-bold animate-pulse text-lg">جاري جلب أحدث بيانات المنشآت الطبية...</p>
                <p className="text-gray-400 mt-2 text-sm">نستخدم الذكاء الاصطناعي لتحديث قواعد البيانات اللحظية</p>
              </div>
            )}
          </>
        ) : (
          selectedFacility && (
            <FacilityDetailsPage 
              facility={selectedFacility} 
              onBack={handleBackToHome}
              isFavorite={favorites.includes(selectedFacility.id)}
              onToggleFavorite={toggleFavorite}
              onShare={handleShare}
            />
          )
        )}
      </main>

      {/* Footer Mobile Call-to-Action */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4 md:hidden flex justify-around shadow-[0_-4px_10px_rgba(0,0,0,0.05)] z-50 no-print">
        <button onClick={() => { setViewMode('list'); handleBackToHome(); }} className={`flex flex-col items-center gap-1 font-medium ${currentPage === 'home' && viewMode === 'list' ? 'text-emerald-600' : 'text-gray-400'}`}>
          <svg className="w-6 h-6" fill={currentPage === 'home' && viewMode === 'list' ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
          <span className="text-[10px]">القائمة</span>
        </button>
        <button onClick={() => { setViewMode('map'); handleBackToHome(); }} className={`flex flex-col items-center gap-1 font-medium ${currentPage === 'home' && viewMode === 'map' ? 'text-emerald-600' : 'text-gray-400'}`}>
          <svg className="w-6 h-6" fill={currentPage === 'home' && viewMode === 'map' ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
          </svg>
          <span className="text-[10px]">الخريطة</span>
        </button>
      </div>
    </div>
  );
};

export default App;
