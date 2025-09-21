export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'manager' | 'viewer';
}

export interface Location {
  id: string;
  name: string;
  type: 'region' | 'province' | 'district' | 'city' | 'town' | 'village';
  parentId?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface Farmer {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  address: {
    street: string;
    locationId: string;
    postalCode?: string;
  };
  dateJoined: string;
  status: 'active' | 'inactive';
  products: string[];
  farmSize?: number;
  farmType?: string;
}

export interface ProductionRecord {
  id: string;
  farmerId: string;
  product: string;
  quantity: number;
  unit: string;
  date: string;
  locationId: string;
  notes?: string;
}

export interface ProductionSummary {
  period: string;
  product: string;
  totalQuantity: number;
  farmerCount: number;
  locationId?: string;
}