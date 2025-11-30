import { createClient } from '@supabase/supabase-js';
import { AllLeavesProduct, AllLeavesInventorySearchResponse, ProductFilters } from './allleaves-api';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

class SecureAllLeavesAPI {
  private supabase = createClient(supabaseUrl, supabaseAnonKey);
  private baseUrl = `${supabaseUrl}/functions/v1`;

  private async callEdgeFunction(functionName: string, params: URLSearchParams, options?: RequestInit): Promise<any> {
    const { data: { session } } = await this.supabase.auth.getSession();

    const headers: Record<string, string> = {
      'Authorization': `Bearer ${supabaseAnonKey}`,
      'Content-Type': 'application/json',
    };

    if (session?.access_token) {
      headers['Authorization'] = `Bearer ${session.access_token}`;
    }

    const url = `${this.baseUrl}/${functionName}?${params.toString()}`;

    const response = await fetch(url, {
      ...options,
      headers: {
        ...headers,
        ...options?.headers,
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Edge Function Error: ${response.status} - ${errorText}`);
    }

    return await response.json();
  }

  async searchInventory(filters: ProductFilters = {}): Promise<AllLeavesInventorySearchResponse> {
    try {
      const params = new URLSearchParams({ action: 'search' });

      const body: any = {};
      if (filters.category) body.category = filters.category;
      if (filters.is_cannabis !== undefined) body.is_cannabis = filters.is_cannabis;
      if (filters.is_smoking !== undefined) body.is_smoking = filters.is_smoking;
      if (filters.is_low_thc !== undefined) body.is_low_thc = filters.is_low_thc;
      if (filters.brand) body.brand = filters.brand;
      if (filters.search) body.item = filters.search;

      const response = await this.callEdgeFunction('allleaves-products', params, {
        method: 'POST',
        body: JSON.stringify(body),
      });

      return response;
    } catch (error) {
      console.error('Error in searchInventory:', error);
      return { data: [], total_rows: 0 };
    }
  }

  async getProductById(id: number): Promise<AllLeavesProduct | null> {
    try {
      const params = new URLSearchParams({
        action: 'product',
        id: id.toString()
      });

      const response = await this.callEdgeFunction('allleaves-products', params);
      return response;
    } catch (error) {
      console.error('Error fetching product:', error);
      return null;
    }
  }

  async getItemGroupById(idItemGroup: number): Promise<any | null> {
    try {
      const params = new URLSearchParams({
        action: 'item-group',
        id: idItemGroup.toString()
      });

      const response = await this.callEdgeFunction('allleaves-products', params);
      return response;
    } catch (error) {
      console.error('Error fetching item group:', error);
      return null;
    }
  }

  async getCategories(): Promise<string[]> {
    try {
      const response = await this.searchInventory();
      const categories = new Set<string>();

      if (response && response.data && Array.isArray(response.data)) {
        response.data.forEach(product => {
          if (product.category) {
            categories.add(product.category);
          }
        });
      }

      return Array.from(categories).sort();
    } catch (error) {
      console.error('Error fetching categories:', error);
      return [];
    }
  }

  async getBrands(): Promise<string[]> {
    try {
      const response = await this.searchInventory();
      const brands = new Set<string>();

      if (response && response.data && Array.isArray(response.data)) {
        response.data.forEach(product => {
          if (product.brand) {
            brands.add(product.brand);
          }
        });
      }

      return Array.from(brands).sort();
    } catch (error) {
      console.error('Error fetching brands:', error);
      return [];
    }
  }

  async createCustomer(customerData: {
    email: string;
    name_first: string;
    name_last: string;
    phone?: string;
  }): Promise<any> {
    try {
      const params = new URLSearchParams({ action: 'create' });

      const response = await this.callEdgeFunction('allleaves-customers', params, {
        method: 'POST',
        body: JSON.stringify(customerData),
      });

      return response;
    } catch (error) {
      console.error('Error creating customer:', error);
      throw error;
    }
  }

  async getCustomer(idCustomer: number): Promise<any> {
    try {
      const params = new URLSearchParams({
        action: 'get',
        id: idCustomer.toString()
      });

      const response = await this.callEdgeFunction('allleaves-customers', params);
      return response;
    } catch (error) {
      console.error('Error getting customer:', error);
      throw error;
    }
  }

  async createOrder(orderData: {
    id_customer: number;
    type?: string;
    use_type?: string;
    pickup_date?: string | null;
    pickup_time?: string | null;
  }): Promise<any> {
    try {
      const params = new URLSearchParams({ action: 'create' });

      const response = await this.callEdgeFunction('allleaves-orders', params, {
        method: 'POST',
        body: JSON.stringify(orderData),
      });

      return response;
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  }

  async addItemToOrder(idOrder: number, itemData: {
    id_item?: number;
    id_batch?: number;
    id_area?: number;
    qty: number;
  }): Promise<any> {
    try {
      const params = new URLSearchParams({ action: 'add-item' });

      const response = await this.callEdgeFunction('allleaves-orders', params, {
        method: 'POST',
        body: JSON.stringify({ idOrder, ...itemData }),
      });

      return response;
    } catch (error) {
      console.error('Error adding item to order:', error);
      throw error;
    }
  }

  async getOrder(idOrder: number): Promise<any> {
    try {
      const params = new URLSearchParams({
        action: 'get',
        id: idOrder.toString()
      });

      const response = await this.callEdgeFunction('allleaves-orders', params);
      return response;
    } catch (error) {
      console.error('Error getting order:', error);
      throw error;
    }
  }

  async getOrders(): Promise<any[]> {
    try {
      const params = new URLSearchParams({ action: 'list' });
      const response = await this.callEdgeFunction('allleaves-orders', params);
      return Array.isArray(response) ? response : [];
    } catch (error) {
      console.error('Error getting orders:', error);
      return [];
    }
  }

  async getItemBatches(idItem: number): Promise<any[]> {
    try {
      const params = new URLSearchParams({
        action: 'batches',
        id_item: idItem.toString()
      });

      const response = await this.callEdgeFunction('allleaves-products', params);
      return Array.isArray(response) ? response : [];
    } catch (error) {
      console.error('Error getting item batches:', error);
      return [];
    }
  }
}

export const secureAllLeavesAPI = new SecureAllLeavesAPI();
