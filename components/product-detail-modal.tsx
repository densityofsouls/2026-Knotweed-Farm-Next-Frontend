'use client';

import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AllLeavesProduct } from '@/lib/allleaves-api';
import { Leaf, Flame, Package, Scale, ShoppingCart, Plus, Minus } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getProductImage } from '@/lib/product-images';
import { CartManager } from '@/lib/cart';
import { supabase } from '@/lib/supabase';
import { useToast } from '@/hooks/use-toast';

interface ProductDetailModalProps {
  product: AllLeavesProduct | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProductDetailModal({
  product,
  open,
  onOpenChange,
}: ProductDetailModalProps) {
  const [imageUrl, setImageUrl] = useState<string>('/logo.png');
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (!product) return;

    const loadImage = async () => {
      if (product.media_list && Array.isArray(product.media_list) && product.media_list.length > 0) {
        const firstMedia = product.media_list[0];
        const url = firstMedia.url || firstMedia.image_url || firstMedia.media_url || firstMedia.s3_url;
        if (url) {
          setImageUrl(url);
          return;
        }
      }

      const directUrl = (product as any).image_url || (product as any).media_url || (product as any).s3_url;
      if (directUrl) {
        setImageUrl(directUrl);
        return;
      }

      const dbImageUrl = await getProductImage(
        product.item,
        product.sku,
        product.brand
      );

      if (dbImageUrl) {
        setImageUrl(dbImageUrl);
      } else {
        setImageUrl('/logo.png');
      }
    };

    loadImage();
    setQuantity(1);
  }, [product]);

  const handleAddToCart = async () => {
    if (!product) return;

    setAdding(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      await CartManager.addItem(product, quantity, user?.id);

      toast({
        title: 'Added to cart',
        description: `${quantity} x ${product.item} added to your cart`,
      });

      setQuantity(1);

      window.dispatchEvent(new CustomEvent('cart-updated'));
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast({
        title: 'Error',
        description: 'Failed to add item to cart',
        variant: 'destructive',
      });
    } finally {
      setAdding(false);
    }
  };

  if (!product) return null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  const getProductDescription = () => {
    if (product.product_description) {
      return product.product_description;
    }

    const category = product.category?.toLowerCase() || '';
    const strain = product.strain || '';
    const brand = product.brand || '';

    if (category.includes('pre-roll')) {
      return `Premium ${strain} pre-rolled cannabis from ${brand}. Expertly crafted for a convenient and consistent experience. Each pre-roll is carefully prepared using quality flower to ensure optimal flavor and effects.`;
    }

    if (category.includes('flower') || category.includes('bud')) {
      return `High-quality ${strain} cannabis flower from ${brand}. Hand-selected and carefully cured to preserve cannabinoids, terpenes, and optimal freshness. Perfect for those who prefer the traditional cannabis experience.`;
    }

    if (category.includes('edible')) {
      return `Delicious ${strain} cannabis-infused edible from ${brand}. Precisely dosed for consistent effects. Edibles offer a smoke-free alternative with longer-lasting effects compared to inhalation methods.`;
    }

    if (category.includes('concentrate') || category.includes('wax') || category.includes('shatter')) {
      return `Premium ${strain} cannabis concentrate from ${brand}. Expertly extracted to preserve cannabinoids and terpenes while delivering potent effects. Ideal for experienced consumers seeking intensity and purity.`;
    }

    if (category.includes('vape') || category.includes('cartridge')) {
      return `${strain} vape cartridge from ${brand}. Convenient and discreet, our vape cartridges deliver smooth, flavorful vapor. Pre-filled and ready to use with a compatible battery.`;
    }

    if (category.includes('tincture') || category.includes('oil')) {
      return `${strain} cannabis tincture from ${brand}. Sublingual drops offer precise dosing and fast-acting effects. A discreet, smoke-free option that can be added to food or beverages.`;
    }

    if (category.includes('topical')) {
      return `${strain} cannabis topical from ${brand}. Applied directly to the skin for localized relief without psychoactive effects. Perfect for targeted application.`;
    }

    return `Premium ${strain} cannabis product from ${brand}. Carefully crafted to meet the highest quality standards, ensuring a consistent and enjoyable experience.`;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-[#285A3C] pr-8">
            {product.item}
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
          <div className="relative h-80 bg-[#F8F7F2] rounded-xl overflow-hidden">
            <Image
              src={imageUrl}
              alt={product.item}
              fill
              className="object-contain p-6"
            />
            {!product.has_available_inventory && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <span className="text-white font-bold text-xl">Out of Stock</span>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                {product.category && (
                  <Badge variant="outline" className="text-sm">
                    {product.category}
                  </Badge>
                )}
                {product.is_low_thc && (
                  <Badge className="bg-blue-500">Low THC</Badge>
                )}
                {product.has_available_inventory ? (
                  <Badge className="bg-green-600">In Stock</Badge>
                ) : (
                  <Badge variant="destructive">Out of Stock</Badge>
                )}
              </div>

              {product.brand && (
                <p className="text-lg text-gray-700 mb-2">
                  <span className="font-semibold">Brand:</span> {product.brand}
                </p>
              )}

              {product.strain && (
                <p className="text-lg text-gray-700 mb-2">
                  <span className="font-semibold">Strain:</span> {product.strain}
                </p>
              )}
            </div>

            <div className="pt-4 border-t border-gray-200">
              <h3 className="text-xl font-bold text-[#285A3C] mb-4">
                Cannabinoid Profile
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {(product.thc > 0 || product.thc_mg > 0) && (
                  <div className="bg-orange-50 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Flame className="h-5 w-5 text-orange-500" />
                      <span className="font-semibold text-gray-700">THC</span>
                    </div>
                    <p className="text-2xl font-bold text-[#1A1A1A]">
                      {product.thc > 0
                        ? `${product.thc.toFixed(1)}%`
                        : `${product.thc_mg}mg`}
                    </p>
                  </div>
                )}

                {(product.cbd > 0 || product.cbd_mg > 0) && (
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Leaf className="h-5 w-5 text-green-600" />
                      <span className="font-semibold text-gray-700">CBD</span>
                    </div>
                    <p className="text-2xl font-bold text-[#1A1A1A]">
                      {product.cbd > 0
                        ? `${product.cbd.toFixed(1)}%`
                        : `${product.cbd_mg}mg`}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {product.weight_useable > 0 && (
              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-center gap-3">
                  <Scale className="h-5 w-5 text-[#285A3C]" />
                  <span className="text-lg">
                    <span className="font-semibold">Weight:</span>{' '}
                    {product.weight_useable} {product.uom_weight_useable}
                  </span>
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-gray-200">
              <h3 className="text-lg font-bold text-[#285A3C] mb-2">
                Description
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {getProductDescription()}
              </p>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Price</p>
                  <p className="text-4xl font-bold text-[#285A3C]">
                    {formatPrice(
                      product.price_retail_adult_use || product.price_retail
                    )}
                  </p>
                </div>
              </div>

              {product.has_available_inventory && (
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium">Quantity:</span>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        disabled={adding}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="text-lg font-semibold w-12 text-center">{quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setQuantity(quantity + 1)}
                        disabled={adding}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <Button
                    className="w-full bg-[#285A3C] hover:bg-[#1f4430] text-white"
                    size="lg"
                    onClick={handleAddToCart}
                    disabled={adding}
                  >
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    {adding ? 'Adding...' : 'Add to Cart'}
                  </Button>

                  <p className="text-xs text-gray-500 text-center">
                    Reserve for pickup at our retail location
                  </p>
                </div>
              )}
            </div>

            <div className="bg-[#F8F7F2] rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Package className="h-5 w-5 text-[#285A3C] mt-1" />
                <div className="text-sm text-gray-700">
                  <p className="font-semibold mb-1">Purchase at Our Location</p>
                  <p>
                    87 E Front Street, Hancock NY 13783
                    <br />
                    Valid ID (21+) required for all purchases
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
