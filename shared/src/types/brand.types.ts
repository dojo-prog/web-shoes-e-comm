export interface Brand {
  id: string;
  name: string;
  logo_url: string | null;
  logo_path: string | null;
  created_at: string;
}

export interface BrandInput {
  name: string;
  logo_url?: string | null;
  logo_path?: string | null;
}
