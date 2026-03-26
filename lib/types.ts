export interface Brewery {
  _id: string;
  obdb_id: string;
  name: string;
  brewery_type?: string;
  street?: string;
  city?: string;
  state?: string;
  postal_code?: string;
  country?: string;
  longitude?: number;
  latitude?: number;
  phone?: string;
  website_url?: string;
}
