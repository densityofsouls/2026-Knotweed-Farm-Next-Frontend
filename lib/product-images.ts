import { supabase } from './supabase';

export interface ProductImage {
  id: string;
  product_name: string;
  sku: string | null;
  image_url: string;
  brand: string | null;
  category: string | null;
}

const imageCache = new Map<string, string>();

export async function getProductImage(
  productName: string,
  sku?: string,
  brand?: string
): Promise<string | null> {
  const cacheKey = `${productName}-${sku || ''}-${brand || ''}`;

  if (imageCache.has(cacheKey)) {
    return imageCache.get(cacheKey)!;
  }

  try {
    let query = supabase
      .from('product_images')
      .select('image_url')
      .limit(1);

    if (sku) {
      const { data, error } = await query.eq('sku', sku).maybeSingle();

      if (!error && data) {
        imageCache.set(cacheKey, data.image_url);
        return data.image_url;
      }
    }

    const normalizedName = productName.toLowerCase().trim();
    const { data, error } = await supabase
      .from('product_images')
      .select('image_url')
      .ilike('product_name', `%${normalizedName}%`)
      .limit(1)
      .maybeSingle();

    if (!error && data) {
      imageCache.set(cacheKey, data.image_url);
      return data.image_url;
    }

    if (brand) {
      const { data: brandData, error: brandError } = await supabase
        .from('product_images')
        .select('image_url')
        .eq('brand', brand)
        .limit(1)
        .maybeSingle();

      if (!brandError && brandData) {
        imageCache.set(cacheKey, brandData.image_url);
        return brandData.image_url;
      }
    }

    return null;
  } catch (error) {
    console.error('Error fetching product image:', error);
    return null;
  }
}

export async function getAllProductImages(): Promise<ProductImage[]> {
  try {
    const { data, error } = await supabase
      .from('product_images')
      .select('*')
      .order('product_name');

    if (error) {
      console.error('Error fetching all product images:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Error fetching all product images:', error);
    return [];
  }
}
