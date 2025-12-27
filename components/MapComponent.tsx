
import React, { useEffect, useRef } from 'react';
import { Facility } from '../types';

interface Props {
  facilities: Facility[];
}

// Access Leaflet from window as it's loaded via CDN
declare const L: any;

const MapComponent: React.FC<Props> = ({ facilities }) => {
  const mapRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const markersLayerRef = useRef<any>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Initialize map if not exists
    if (!mapRef.current) {
      mapRef.current = L.map(containerRef.current).setView([26.8206, 30.8025], 6);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap'
      }).addTo(mapRef.current);
      markersLayerRef.current = L.featureGroup().addTo(mapRef.current);
    }

    // Clear existing markers
    if (markersLayerRef.current) {
      markersLayerRef.current.clearLayers();
    }

    if (facilities.length > 0) {
      facilities.forEach(facility => {
        if (!facility.location?.lat || !facility.location?.lng) return;

        // Custom marker icons based on type
        const color = facility.type === 'hospital' ? '#2563eb' : '#9333ea';
        const markerHtml = `
          <div style="background-color: ${color}; width: 24px; height: 24px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;">
            <div style="transform: rotate(45deg); width: 8px; height: 8px; background: white; border-radius: 50%;"></div>
          </div>
        `;
        
        const customIcon = L.divIcon({
          html: markerHtml,
          className: '',
          iconSize: [24, 24],
          iconAnchor: [12, 24]
        });

        const popupContent = `
          <div dir="rtl" class="p-4 font-sans text-right">
            <span class="inline-block px-2 py-0.5 rounded-full text-[9px] font-bold uppercase mb-1 ${
              facility.type === 'hospital' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
            }">
              ${facility.type === 'hospital' ? 'مستشفى خاص' : 'مركز طبي خاص'}
            </span>
            <h4 class="font-bold text-gray-900 mb-1">${facility.name}</h4>
            <div class="flex items-center gap-1 mb-2 text-yellow-500">
               <span class="text-xs font-bold">${facility.rating}</span>
               <svg class="w-3 h-3 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
            </div>
            <p class="text-xs text-gray-600 mb-3">${facility.address}</p>
            <a href="${facility.mapUrl}" target="_blank" class="block w-full text-center bg-emerald-600 text-white text-xs font-bold py-2 rounded-lg hover:bg-emerald-700 transition-colors">
              عرض الاتجاهات
            </a>
          </div>
        `;

        const marker = L.marker([facility.location.lat, facility.location.lng], { icon: customIcon })
          .bindPopup(popupContent);
        
        markersLayerRef.current.addLayer(marker);
      });

      // Fit map to bounds of markers
      const bounds = markersLayerRef.current.getBounds();
      if (bounds.isValid()) {
        mapRef.current.fitBounds(bounds, { padding: [50, 50] });
      }
    }

    return () => {
      // Cleanup happens via the refs, but no specific action needed on re-render
    };
  }, [facilities]);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-[400px] md:h-[600px] rounded-3xl overflow-hidden border border-gray-100 shadow-inner z-10"
    />
  );
};

export default MapComponent;
