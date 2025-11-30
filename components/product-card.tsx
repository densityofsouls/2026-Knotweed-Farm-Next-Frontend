'use client';

import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { AllLeavesProduct } from '@/lib/allleaves-api';
import { Leaf, Flame } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getProductImage } from '@/lib/product-images';

interface ProductCardProps {
  product: AllLeavesProduct;
  onClick?: () => void;
}

export function ProductCard({ product, onClick }: ProductCardProps) {
  const [imageUrl, setImageUrl] = useState<string>('/logo.png');

  useEffect(() => {
    const loadImage = async () => {
      console.log(`[ProductCard] Analyzing image for ${product.item}:`, {
        has_media_list: !!product.media_list,
        media_list_length: product.media_list?.length,
        media_list: product.media_list,
        sku: product.sku,
        brand: product.brand
      });

      if (product.media_list && Array.isArray(product.media_list) && product.media_list.length > 0) {
        const firstMedia = product.media_list[0];
        console.log(`[ProductCard] First media item:`, firstMedia);
        const url = firstMedia.url || firstMedia.image_url || firstMedia.media_url || firstMedia.s3_url;
        if (url) {
          console.log(`[ProductCard] ✅ Using API image URL for ${product.item}:`, url);
          setImageUrl(url);
          return;
        }
      }

      const directUrl = (product as any).image_url || (product as any).media_url || (product as any).s3_url;
      if (directUrl) {
        console.log(`[ProductCard] ✅ Using direct image URL for ${product.item}:`, directUrl);
        setImageUrl(directUrl);
        return;
      }

      console.log(`[ProductCard] 🔍 Checking database for image: ${product.item}`);
      const dbImageUrl = await getProductImage(
        product.item,
        product.sku,
        product.brand
      );

      if (dbImageUrl) {
        console.log(`[ProductCard] ✅ Using database image for ${product.item}:`, dbImageUrl);
        setImageUrl(dbImageUrl);
      } else {
        console.log(`[ProductCard] ❌ No image found for ${product.item}, using logo fallback`);
        setImageUrl('/logo.png');
      }
    };

    loadImage();
  }, [product.item, product.sku, product.brand, product.media_list]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  const getTHCDisplay = () => {
    if (product.thc > 0) {
      return `${product.thc.toFixed(1)}% THC`;
    }
    if (product.thc_mg > 0) {
      return `${product.thc_mg}mg THC`;
    }
    return null;
  };

  const getCBDDisplay = () => {
    if (product.cbd > 0) {
      return `${product.cbd.toFixed(1)}% CBD`;
    }
    if (product.cbd_mg > 0) {
      return `${product.cbd_mg}mg CBD`;
    }
    return null;
  };

  return (
    <Card
      className="group cursor-pointer hover:shadow-xl transition-all duration-300 border-2 hover:border-[#285A3C] overflow-hidden"
      onClick={onClick}
    >
      <div className="relative h-64 bg-[#F8F7F2] overflow-hidden">
        <Image
          src={imageUrl}
          alt={product.item}
          fill
          className="object-cover p-2 group-hover:scale-105 transition-transform duration-300"
        />
        {!product.has_available_inventory && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-white font-bold text-lg">Out of Stock</span>
          </div>
        )}
        {product.is_low_thc && (
          <Badge className="absolute top-3 left-3 bg-blue-500 hover:bg-blue-600">
            Low THC
          </Badge>
        )}
      </div>

      <CardContent className="p-4">
        <div className="mb-2">
          <h3 className="font-bold text-lg text-[#1A1A1A] line-clamp-2 group-hover:text-[#285A3C] transition-colors">
            {product.item}
          </h3>
          {product.brand && (
            <p className="text-sm text-gray-600 mt-1">{product.brand}</p>
          )}
        </div>

        {product.category && (
          <Badge variant="outline" className="mb-3 text-xs">
            {product.category}
          </Badge>
        )}

        <div className="flex items-center gap-3 mb-3">
          {getTHCDisplay() && (
            <div className="flex items-center gap-1 text-sm">
              <Flame className="h-4 w-4 text-orange-500" />
              <span className="font-semibold text-[#1A1A1A]">
                {getTHCDisplay()}
              </span>
            </div>
          )}
          {getCBDDisplay() && (
            <div className="flex items-center gap-1 text-sm">
              <Leaf className="h-4 w-4 text-green-600" />
              <span className="font-semibold text-[#1A1A1A]">
                {getCBDDisplay()}
              </span>
            </div>
          )}
        </div>

        {product.strain && (
          <p className="text-sm text-gray-600 mb-3">
            <span className="font-medium">Strain:</span> {product.strain}
          </p>
        )}

        {product.weight_useable > 0 && (
          <p className="text-sm text-gray-600 mb-3">
            {product.weight_useable} {product.uom_weight_useable}
          </p>
        )}

        <div className="pt-3 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-[#285A3C]">
              {formatPrice(product.price_retail_adult_use || product.price_retail)}
            </span>
            {product.has_available_inventory && (
              <Badge className="bg-green-600 hover:bg-green-700">
                In Stock
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
