'use client';

import { useState, useEffect } from 'react';
import { allLeavesAPI, AllLeavesProduct, ProductFilters } from '@/lib/allleaves-api';
import { ProductCard } from '@/components/product-card';
import { ProductFilters as ProductFiltersComponent } from '@/components/product-filters';
import { ProductDetailModal } from '@/components/product-detail-modal';
import { Loader2, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function ProductsPage() {
  const [products, setProducts] = useState<AllLeavesProduct[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<AllLeavesProduct[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [brands, setBrands] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<AllLeavesProduct | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    loadProducts();
    loadFilterOptions();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await allLeavesAPI.searchInventory();

      console.log('[Products] Full API response sample:', JSON.stringify(response.data[0], null, 2));

      // Filter to only show products with available inventory
      const inStockProducts = response.data.filter(p => p.has_available_inventory);

      setProducts(inStockProducts);
      setFilteredProducts(inStockProducts);
    } catch (err) {
      console.error('Error loading products:', err);
      setError('Unable to load products. Please check your API configuration.');
    } finally {
      setLoading(false);
    }
  };

  const loadFilterOptions = async () => {
    try {
      const [categoriesData, brandsData] = await Promise.all([
        allLeavesAPI.getCategories(),
        allLeavesAPI.getBrands(),
      ]);
      setCategories(categoriesData);
      setBrands(brandsData);
    } catch (err) {
      console.error('Error loading filter options:', err);
    }
  };

  const handleFilterChange = (filters: ProductFilters) => {
    let filtered = [...products];

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.item.toLowerCase().includes(searchLower) ||
          p.brand?.toLowerCase().includes(searchLower) ||
          p.category?.toLowerCase().includes(searchLower)
      );
    }

    if (filters.category) {
      filtered = filtered.filter((p) => p.category === filters.category);
    }

    if (filters.brand) {
      filtered = filtered.filter((p) => p.brand === filters.brand);
    }

    if (filters.is_smoking !== undefined) {
      filtered = filtered.filter((p) => p.is_smoking === filters.is_smoking);
    }

    if (filters.min_price !== undefined || filters.max_price !== undefined) {
      filtered = filtered.filter((p) => {
        const price = p.price_retail_adult_use || p.price_retail;
        const minPrice = filters.min_price ?? 0;
        const maxPrice = filters.max_price ?? Infinity;
        return price >= minPrice && price <= maxPrice;
      });
    }

    if (filters.min_thc !== undefined || filters.max_thc !== undefined) {
      filtered = filtered.filter((p) => {
        const thc = p.thc || 0;
        const minThc = filters.min_thc ?? 0;
        const maxThc = filters.max_thc ?? 100;
        return thc >= minThc && thc <= maxThc;
      });
    }

    setFilteredProducts(filtered);
  };

  const handleProductClick = (product: AllLeavesProduct) => {
    setSelectedProduct(product);
    setModalOpen(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8F7F2] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-[#285A3C] mx-auto mb-4" />
          <p className="text-lg text-[#1A1A1A]">Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#F8F7F2] py-12">
        <div className="max-w-4xl mx-auto px-4">
          <Alert variant="destructive">
            <AlertCircle className="h-5 w-5" />
            <AlertTitle>Unable to Load Products</AlertTitle>
            <AlertDescription>
              {error}
              <br />
              <br />
              Please ensure your AllLeaves API credentials are configured correctly in
              the <code className="bg-black/10 px-2 py-1 rounded">lib/config.ts</code> file
              or environment variables.
            </AlertDescription>
          </Alert>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F7F2]">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-[#285A3C] mb-2">
            Our Products
          </h1>
          <p className="text-lg text-[#1A1A1A]">
            Browse our selection of {products?.length || 0} premium cannabis products
          </p>
        </div>

        <ProductFiltersComponent
          onFilterChange={handleFilterChange}
          categories={categories}
          brands={brands}
        />

        {filteredProducts?.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-xl text-gray-600">
              No products match your filters. Try adjusting your search criteria.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-4 text-sm text-gray-600">
              Showing {filteredProducts?.length || 0} of {products?.length || 0} products
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts?.map((product) => (
                <ProductCard
                  key={product.id_item}
                  product={product}
                  onClick={() => handleProductClick(product)}
                />
              ))}
            </div>
          </>
        )}

        <div className="mt-12 text-center text-sm text-gray-600 bg-white rounded-xl p-6 shadow-md">
          <p className="mb-2">
            All products subject to availability. Prices include all applicable taxes.
          </p>
          <p>
            Valid government-issued ID (21+) required for all purchases at our retail
            location.
          </p>
        </div>
      </div>

      <ProductDetailModal
        product={selectedProduct}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </div>
  );
}
