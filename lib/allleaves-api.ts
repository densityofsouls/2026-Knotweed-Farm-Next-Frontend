import { ALLLEAVES_CONFIG } from './config';

export interface AllLeavesProduct {
  id_item: number;
  id_item_group: number;
  item: string;
  item_group: string;
  product_description: string;
  category: string;
  category_path: string;
  brand: string;
  strain: string;
  vendor: string;
  weight_useable: number;
  price_retail: number;
  price_retail_adult_use: number;
  price_retail_medical_use: number;
  thc: number;
  cbd: number;
  thc_mg: number;
  cbd_mg: number;
  is_cannabis: boolean;
  is_adult_use: boolean;
  is_medical_use: boolean;
  is_low_thc: boolean;
  is_medicated: boolean;
  is_smoking: boolean;
  is_low_thc_and_medical: boolean;
  batch_required: boolean;
  has_inventory: boolean;
  has_available_inventory: boolean;
  media_list?: Array<{
    url?: string;
    image_url?: string;
    media_url?: string;
    type?: string;
    position?: number;
    [key: string]: any;
  }>;
  metrc_item_id?: string;
  metrc_name?: string;
  metrc_category?: string;
  uom: string;
  uom_weight_useable: string;
  delivery_route?: string;
  barcode?: string;
  sku?: string;
}

export interface AllLeavesInventorySearchResponse {
  data: AllLeavesProduct[];
  total_rows: number;
}

export interface ProductFilters {
  category?: string;
  is_cannabis?: boolean;
  is_adult_use?: boolean;
  is_smoking?: boolean;
  is_low_thc?: boolean;
  brand?: string;
  search?: string;
  min_price?: number;
  max_price?: number;
  min_thc?: number;
  max_thc?: number;
}

interface AuthResponse {
  token?: string;
  access_token?: string;
  [key: string]: any;
}

class AllLeavesAPI {
  private baseURL: string;
  private username: string;
  private password: string;
  private locationId: string;
  private authToken: string | null = null;
  private tokenExpiry: number | null = null;

  constructor() {
    this.baseURL = ALLLEAVES_CONFIG.API_URL;
    this.username = ALLLEAVES_CONFIG.USERNAME;
    this.password = ALLLEAVES_CONFIG.PASSWORD;
    this.locationId = ALLLEAVES_CONFIG.LOCATION_ID;
  }

  private async authenticate(): Promise<string> {
    if (this.authToken && this.tokenExpiry && Date.now() < this.tokenExpiry) {
      return this.authToken;
    }

    try {
      console.log('Authenticating with AllLeaves...', {
        url: `${this.baseURL}/api/auth`,
        username: this.username,
        locationId: this.locationId
      });

      const response = await fetch(`${this.baseURL}/api/auth`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: this.username,
          password: this.password,
        }),
      });

      console.log('Auth response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Auth failed with response:', errorText);
        throw new Error(`Authentication failed: ${response.status} ${response.statusText}`);
      }

      const data: AuthResponse = await response.json();
      console.log('Auth response data:', data);

      this.authToken = data.token || data.access_token || '';
      this.tokenExpiry = Date.now() + (3600 * 1000);

      return this.authToken;
    } catch (error) {
      console.error('AllLeaves Authentication Error:', error);
      throw new Error('Failed to authenticate with AllLeaves. Please check your credentials.');
    }
  }

  private async fetchAPI<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const token = await this.authenticate();
    const url = `${this.baseURL}${endpoint}`;

    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
      ...options.headers,
    };

    try {
      console.log('Fetching API:', { url, method: options.method || 'GET' });
      const response = await fetch(url, {
        ...options,
        headers,
      });

      console.log('API Response:', {
        url,
        status: response.status,
        statusText: response.statusText,
        contentType: response.headers.get('content-type')
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('API Error Response:', errorText);

        if (response.status === 401) {
          this.authToken = null;
          this.tokenExpiry = null;
          const retryToken = await this.authenticate();
          const retryResponse = await fetch(url, {
            ...options,
            headers: {
              ...headers,
              'Authorization': `Bearer ${retryToken}`,
            },
          });

          if (!retryResponse.ok) {
            const retryErrorText = await retryResponse.text();
            console.error('Retry API Error Response:', retryErrorText);
            throw new Error(`API Error: ${retryResponse.status} ${retryResponse.statusText}`);
          }

          const retryData = await retryResponse.json();
          console.log('Retry API Success Data:', retryData);
          return retryData;
        }

        throw new Error(`API Error: ${response.status} ${response.statusText} - ${errorText}`);
      }

      const data = await response.json();
      console.log('API Success Data:', data);
      return data;
    } catch (error) {
      console.error('AllLeaves API Error:', error);
      throw error;
    }
  }

  async searchInventory(filters: ProductFilters = {}): Promise<AllLeavesInventorySearchResponse> {
    const body: any = {
      is_adult_use: true,
      has_available_inventory: true,
      include_media: true, // Request media to be included
    };

    if (this.locationId) {
      body.id_location = parseInt(this.locationId);
    }

    if (filters.category) body.category = filters.category;
    if (filters.is_cannabis !== undefined) body.is_cannabis = filters.is_cannabis;
    if (filters.is_smoking !== undefined) body.is_smoking = filters.is_smoking;
    if (filters.is_low_thc !== undefined) body.is_low_thc = filters.is_low_thc;
    if (filters.brand) body.brand = filters.brand;
    if (filters.search) body.item = filters.search;

    try {
      console.log('Searching inventory with filters:', body);

      const response = await this.fetchAPI<AllLeavesInventorySearchResponse>('/api/inventory/search', {
        method: 'POST',
        body: JSON.stringify(body),
      });

      console.log('Search inventory response:', response);

      // API returns array directly, not wrapped in { data, total_rows }
      if (Array.isArray(response)) {
        // Log first product to check media_list
        if (response.length > 0) {
          console.log('=== ALLLEAVES API RESPONSE ANALYSIS ===');
          console.log('Total products returned:', response.length);
          console.log('FIRST PRODUCT COMPLETE:', JSON.stringify(response[0], null, 2));
          console.log('FIRST PRODUCT KEYS:', Object.keys(response[0]));
          console.log('FIRST PRODUCT media_list:', response[0].media_list);
          console.log('FIRST PRODUCT has image fields?:', {
            image_url: response[0].image_url,
            media_url: response[0].media_url,
            s3_url: response[0].s3_url,
            url: response[0].url
          });
        }
        return {
          data: response,
          total_rows: response.length
        };
      }

      // Handle object response format (if API changes)
      if (response && typeof response === 'object' && 'data' in response) {
        return response;
      }

      console.warn('API returned invalid response structure:', response);
      return { data: [], total_rows: 0 };
    } catch (error) {
      console.error('Error in searchInventory:', error);
      return { data: [], total_rows: 0 };
    }
  }

  async getProductById(id: number): Promise<AllLeavesProduct | null> {
    try {
      const response = await this.fetchAPI<AllLeavesProduct>(`/api/inventory/item/${id}`, {
        method: 'GET',
      });
      console.log(`[getProductById] Product ${id} response:`, response);
      return response;
    } catch (error) {
      console.error('Error fetching product:', error);
      return null;
    }
  }

  async getItemGroupById(idItemGroup: number): Promise<any | null> {
    try {
      const response = await this.fetchAPI<any>(`/api/inventory/item-group/${idItemGroup}`, {
        method: 'GET',
      });
      console.log(`[getItemGroupById] Item group ${idItemGroup} response:`, response);
      return response;
    } catch (error) {
      console.error('Error fetching item group:', error);
      return null;
    }
  }


  async getCategories(): Promise<string[]> {
    console.log('[getCategories] VERSION 3 - STARTING');
    try {
      const response = await this.searchInventory();
      console.log('[getCategories] Got response:', response);
      const categories = new Set<string>();

      if (response && response.data && Array.isArray(response.data)) {
        console.log('[getCategories] Processing', response.data.length, 'items');
        response.data.forEach(product => {
          if (product.category) {
            categories.add(product.category);
          }
        });
      } else {
        console.warn('[getCategories] Invalid response:', response);
      }

      const result = Array.from(categories).sort();
      console.log('[getCategories] Returning', result.length, 'categories');
      return result;
    } catch (error) {
      console.error('Error fetching categories:', error);
      return [];
    }
  }

  async getBrands(): Promise<string[]> {
    console.log('[getBrands] VERSION 3 - STARTING');
    try {
      const response = await this.searchInventory();
      console.log('[getBrands] Got response:', response);
      const brands = new Set<string>();

      if (response && response.data && Array.isArray(response.data)) {
        console.log('[getBrands] Processing', response.data.length, 'items');
        response.data.forEach(product => {
          if (product.brand) {
            brands.add(product.brand);
          }
        });
      } else {
        console.warn('[getBrands] Invalid response:', response);
      }

      const result = Array.from(brands).sort();
      console.log('[getBrands] Returning', result.length, 'brands');
      return result;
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
      console.log('[createCustomer] Creating customer:', customerData);
      const response = await this.fetchAPI('/api/customer', {
        method: 'POST',
        body: JSON.stringify({
          ...customerData,
          id_location: parseInt(this.locationId),
        }),
      });
      console.log('[createCustomer] Response:', response);
      return response;
    } catch (error) {
      console.error('Error creating customer:', error);
      throw error;
    }
  }

  async getCustomer(idCustomer: number): Promise<any> {
    try {
      console.log('[getCustomer] Getting customer:', idCustomer);
      const response = await this.fetchAPI(`/api/customer/${idCustomer}`, {
        method: 'GET',
      });
      console.log('[getCustomer] Response:', response);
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
      console.log('[createOrder] Creating order:', orderData);
      const response = await this.fetchAPI('/api/order', {
        method: 'POST',
        body: JSON.stringify({
          id_customer: orderData.id_customer,
          id_location: parseInt(this.locationId),
          id_status: 1,
          type: orderData.type || 'retail',
          use_type: orderData.use_type || 'adult',
          auto_apply_discount_exclusions: [],
          delivery_address: null,
          pickup_date: orderData.pickup_date || null,
          pickup_time: orderData.pickup_time || null,
          apply_delivery_fee: null,
          delivery_fee: 0,
          complete: false,
          void: false,
          void_reason: null,
          void_reason_other: null,
          verified: false,
          verified_by: null,
          packed: false,
          packed_by: null,
          scheduled: false,
          scheduled_by: null,
          id_user_working: null,
        }),
      });
      console.log('[createOrder] Response:', response);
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
      console.log('[addItemToOrder] Adding item to order:', { idOrder, itemData });
      const response = await this.fetchAPI(`/api/order/${idOrder}/item`, {
        method: 'POST',
        body: JSON.stringify(itemData),
      });
      console.log('[addItemToOrder] Response:', response);
      return response;
    } catch (error) {
      console.error('Error adding item to order:', error);
      throw error;
    }
  }

  async getOrder(idOrder: number): Promise<any> {
    try {
      console.log('[getOrder] Getting order:', idOrder);
      const response = await this.fetchAPI(`/api/order/${idOrder}`, {
        method: 'GET',
      });
      console.log('[getOrder] Response:', response);
      return response;
    } catch (error) {
      console.error('Error getting order:', error);
      throw error;
    }
  }

  async getOrders(): Promise<any[]> {
    try {
      console.log('[getOrders] Getting all orders');
      const response = await this.fetchAPI<any[]>('/api/order', {
        method: 'GET',
      });
      console.log('[getOrders] Response:', response);
      return Array.isArray(response) ? response : [];
    } catch (error) {
      console.error('Error getting orders:', error);
      return [];
    }
  }

  async getItemBatches(idItem: number): Promise<any[]> {
    try {
      console.log('[getItemBatches] Getting batches for item:', idItem);
      const body: any = {
        id_item: idItem,
        id_location: parseInt(this.locationId),
        has_available_inventory: true,
      };

      const response = await this.fetchAPI<any>('/api/inventory/search', {
        method: 'POST',
        body: JSON.stringify(body),
      });

      console.log('[getItemBatches] Response:', response);

      if (Array.isArray(response) && response.length > 0) {
        const item = response[0];
        console.log('[getItemBatches] Item data:', item);

        if (item.inventory_batches && Array.isArray(item.inventory_batches)) {
          return item.inventory_batches;
        }

        return [{
          id_batch: item.id_batch || null,
          id_area: item.id_area || null,
          qty_available: item.qty_available || 0
        }];
      }

      return [];
    } catch (error) {
      console.error('Error getting item batches:', error);
      return [];
    }
  }
}

export const allLeavesAPI = new AllLeavesAPI();
