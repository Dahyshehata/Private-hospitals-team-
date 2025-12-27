
export interface Facility {
  id: string;
  name: string;
  type: 'hospital' | 'medical_center';
  address: string;
  services: string[];
  rating: number;
  hours: string;
  location: {
    lat: number;
    lng: number;
  };
  mapUrl?: string;
}

export interface AreaStats {
  hospitalsCount: number;
  centersCount: number;
  hospitalPercentage: number;
  centerPercentage: number;
  totalHospitalsInEgypt: number;
  totalCentersInEgypt: number;
}

export interface SearchResult {
  stats: AreaStats;
  facilities: Facility[];
  description: string;
}

export interface Favorite {
  id: string;
  name: string;
  type: string;
}
