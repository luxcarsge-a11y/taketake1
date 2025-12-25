import { useState, useEffect } from 'react';
import { supabase, Listing, ListingImage } from '../supabaseClient';

export interface ListingWithImages extends Listing {
  images: ListingImage[];
}

export function useListings(limit = 20) {
  const [listings, setListings] = useState<ListingWithImages[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    fetchListings();
  }, [limit]);

  const fetchListings = async () => {
    try {
      setLoading(true);
      
      // Fetch listings
      const { data: listingsData, error: listingsError } = await supabase
        .from('listings')
        .select('*')
        .eq('status', 'active')
        .order('created_at', { ascending: false })
        .limit(limit);

      if (listingsError) throw listingsError;

      // Fetch images for all listings
      const listingIds = listingsData?.map((l) => l.id) || [];
      const { data: imagesData, error: imagesError } = await supabase
        .from('listing_images')
        .select('*')
        .in('listing_id', listingIds)
        .order('order_index');

      if (imagesError) throw imagesError;

      // Combine listings with their images
      const listingsWithImages = listingsData?.map((listing) => ({
        ...listing,
        images: imagesData?.filter((img) => img.listing_id === listing.id) || [],
      })) || [];

      setListings(listingsWithImages);
      setError(null);
    } catch (err) {
      setError(err as Error);
      console.error('Error fetching listings:', err);
    } finally {
      setLoading(false);
    }
  };

  return { listings, loading, error, refetch: fetchListings };
}

export function useHotSales(limit = 10) {
  const [hotSales, setHotSales] = useState<ListingWithImages[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    fetchHotSales();
  }, [limit]);

  const fetchHotSales = async () => {
    try {
      setLoading(true);
      
      const { data: listingsData, error: listingsError } = await supabase
        .from('listings')
        .select('*')
        .eq('status', 'active')
        .eq('is_hot_sale', true)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (listingsError) throw listingsError;

      const listingIds = listingsData?.map((l) => l.id) || [];
      const { data: imagesData, error: imagesError } = await supabase
        .from('listing_images')
        .select('*')
        .in('listing_id', listingIds)
        .order('order_index');

      if (imagesError) throw imagesError;

      const listingsWithImages = listingsData?.map((listing) => ({
        ...listing,
        images: imagesData?.filter((img) => img.listing_id === listing.id) || [],
      })) || [];

      setHotSales(listingsWithImages);
      setError(null);
    } catch (err) {
      setError(err as Error);
      console.error('Error fetching hot sales:', err);
    } finally {
      setLoading(false);
    }
  };

  return { hotSales, loading, error, refetch: fetchHotSales };
}