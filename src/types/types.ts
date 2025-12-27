export type UserRole = 'user' | 'admin';

export type FabricType = 
  | 'cotton' 
  | 'silk' 
  | 'synthetic' 
  | 'wool' 
  | 'linen' 
  | 'polyester' 
  | 'rayon' 
  | 'denim' 
  | 'chiffon' 
  | 'velvet' 
  | 'other';

export type GarmentType = 
  | 'kurti' 
  | 'blouse' 
  | 'kidswear' 
  | 'dress' 
  | 'shirt' 
  | 'pants' 
  | 'skirt' 
  | 'saree' 
  | 'dupatta' 
  | 'other';

export interface Profile {
  id: string;
  email: string | null;
  phone: string | null;
  username: string | null;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

export interface Fabric {
  id: string;
  user_id: string;
  fabric_type: FabricType;
  color: string;
  pattern: string | null;
  length_meters: number;
  width_meters: number;
  client_name: string | null;
  notes: string | null;
  entry_date: string;
  is_available: boolean;
  created_at: string;
  updated_at: string;
}

export interface GarmentTemplate {
  id: string;
  garment_type: GarmentType;
  name: string;
  description: string | null;
  fabric_required_meters: number;
  min_width_meters: number;
  created_at: string;
}

export interface ProductionRecord {
  id: string;
  user_id: string;
  fabric_id: string;
  garment_template_id: string;
  quantity: number;
  fabric_used_meters: number;
  fabric_saved_meters: number;
  cost_reduction: number;
  production_date: string;
  notes: string | null;
  created_at: string;
}

export interface WeeklyReport {
  id: string;
  user_id: string;
  week_start_date: string;
  week_end_date: string;
  total_fabric_available: number;
  total_fabric_used: number;
  total_fabric_saved: number;
  total_cost_reduction: number;
  garments_produced: number;
  created_at: string;
}

export interface FabricRecommendation {
  fabric: Fabric;
  template: GarmentTemplate;
  quantity: number;
  fabricUsed: number;
  fabricRemaining: number;
  wastePercentage: number;
}

export interface DashboardStats {
  totalFabrics: number;
  availableFabrics: number;
  totalFabricMeters: number;
  garmentsProduced: number;
  fabricSaved: number;
  costReduction: number;
}
