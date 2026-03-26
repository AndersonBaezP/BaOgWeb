export type ServiceRow = {
  id: string;
  title: string;
  description: string;
  icon: string | null;
  service_section?: "paginas-web" | "streaming" | "antivirus" | "otros-servicios" | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
};

export type PlanRow = {
  id: string;
  name: string;
  price: number;
  original_price?: number | null;
  offer_price?: number | null;
  discount_percentage?: number | null;
  pricing_section?:
    | "ofertas"
    | "paginas-web"
    | "tesis"
    | "canva-educativo"
    | "help-desk"
    | "driver-booster"
    | "streaming"
    | "antivirus"
    | "otros-planes"
    | null;
  billing_period: string;
  features: string[];
  is_basic?: boolean;
  is_standard?: boolean;
  is_premium?: boolean;
  is_popular: boolean;
  sort_order: number;
  is_active: boolean;
  created_at: string;
};

export type PortfolioRow = {
  id: string;
  title: string;
  description: string;
  image_url: string;
  tags: string[];
  project_url: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
};

export type LeadRow = {
  id: string;
  full_name: string;
  email: string;
  message: string;
  status: string;
  created_at: string;
};
