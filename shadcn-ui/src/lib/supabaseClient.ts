import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ecwesugnjbwtzzcglvou.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVjd2VzdWduamJ3dHp6Y2dsdm91Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY1NzU0MDksImV4cCI6MjA4MjE1MTQwOX0.VKrw_1IeYr2DZ-snBPd8puiGWBK6SHzKtrmiEkUuxsc';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface Profile {
  id: string;
  username?: string;
  full_name?: string;
  avatar_url?: string;
  phone?: string;
  role: 'user' | 'driver' | 'business' | 'admin';
  is_verified: boolean;
  rating: number;
  total_reviews: number;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name_en: string;
  name_ru: string;
  name_ge: string;
  icon?: string;
  parent_id?: string;
  created_at: string;
}

export interface Listing {
  id: string;
  user_id: string;
  category_id?: string;
  title: string;
  description?: string;
  price: number;
  currency: string;
  sale_mode: 'sell' | 'rent' | 'service';
  location?: string;
  latitude?: number;
  longitude?: number;
  status: 'active' | 'sold' | 'rented' | 'inactive';
  views: number;
  favorites: number;
  is_hot_sale: boolean;
  discount_percentage?: number;
  created_at: string;
  updated_at: string;
}

export interface ListingImage {
  id: string;
  listing_id: string;
  image_url: string;
  is_primary: boolean;
  order_index: number;
  created_at: string;
}