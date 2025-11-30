import { supabase } from './supabase';
import { AllLeavesProduct, allLeavesAPI } from './allleaves-api';

export interface CartItem {
  id: string;
  cart_id: string;
  id_inventory_item?: number;
  id_batch?: number;
  id_area?: number;
  sku: string;
  name: string;
  price: number;
  quantity: number;
  product_data: AllLeavesProduct;
  created_at: string;
}

export interface Cart {
  id: string;
  customer_profile_id?: string;
  session_id?: string;
  created_at: string;
  updated_at: string;
  expires_at: string;
  items?: CartItem[];
}

export class CartManager {
  private static async getOrCreateCart(userId?: string): Promise<string> {
    if (userId) {
      console.log('[CartManager] Looking for existing cart for user:', userId);
      const { data: existingCart, error: selectError } = await supabase
        .from('carts')
        .select('id')
        .eq('customer_profile_id', userId)
        .maybeSingle();

      if (selectError) {
        console.error('[CartManager] Error querying for existing cart:', selectError);
      }

      if (existingCart) {
        console.log('[CartManager] Found existing cart:', existingCart.id);
        await supabase
          .from('carts')
          .update({ updated_at: new Date().toISOString() })
          .eq('id', existingCart.id);
        return existingCart.id;
      }

      console.log('[CartManager] No existing cart found, creating new cart');
      const { data: newCart, error } = await supabase
        .from('carts')
        .insert({
          customer_profile_id: userId,
        })
        .select('id')
        .single();

      if (error) {
        console.error('[CartManager] Error creating new cart:', error);
        throw error;
      }
      console.log('[CartManager] Created new cart:', newCart.id);
      return newCart.id;
    }

    const sessionId = this.getSessionId();
    const { data: existingCart } = await supabase
      .from('carts')
      .select('id')
      .eq('session_id', sessionId)
      .maybeSingle();

    if (existingCart) {
      await supabase
        .from('carts')
        .update({ updated_at: new Date().toISOString() })
        .eq('id', existingCart.id);
      return existingCart.id;
    }

    const { data: newCart, error } = await supabase
      .from('carts')
      .insert({
        session_id: sessionId,
      })
      .select('id')
      .single();

    if (error) throw error;
    return newCart.id;
  }

  private static getSessionId(): string {
    let sessionId = localStorage.getItem('cart_session_id');
    if (!sessionId) {
      sessionId = `session_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
      localStorage.setItem('cart_session_id', sessionId);
    }
    return sessionId;
  }

  static async addItem(product: AllLeavesProduct, quantity: number = 1, userId?: string): Promise<void> {
    console.log('[CartManager] Adding item:', { productName: product.item, quantity, userId });
    const cartId = await this.getOrCreateCart(userId);
    console.log('[CartManager] Using cart ID:', cartId);

    const { data: existingItem, error: selectError } = await supabase
      .from('cart_items')
      .select('*')
      .eq('cart_id', cartId)
      .eq('sku', product.sku || product.item)
      .maybeSingle();

    if (selectError) {
      console.error('[CartManager] Error checking existing item:', selectError);
      throw selectError;
    }

    if (existingItem) {
      console.log('[CartManager] Updating existing item:', existingItem.id);
      const { error } = await supabase
        .from('cart_items')
        .update({
          quantity: existingItem.quantity + quantity,
        })
        .eq('id', existingItem.id);

      if (error) {
        console.error('[CartManager] Error updating item:', error);
        throw error;
      }
      console.log('[CartManager] Item updated successfully');
    } else {
      console.log('[CartManager] Inserting new item');

      let idBatch = null;
      let idArea = null;

      try {
        console.log('[CartManager] Fetching batch info for item:', product.id_item);
        const batches = await allLeavesAPI.getItemBatches(product.id_item);
        if (batches && batches.length > 0) {
          const firstAvailableBatch = batches.find(b => b.qty_available > 0) || batches[0];
          idBatch = firstAvailableBatch.id_batch;
          idArea = firstAvailableBatch.id_area;
          console.log('[CartManager] Found batch:', { idBatch, idArea, available: firstAvailableBatch.qty_available });
        } else {
          console.warn('[CartManager] No batches found for item:', product.id_item);
        }
      } catch (error) {
        console.error('[CartManager] Error fetching batch info:', error);
      }

      const { error } = await supabase
        .from('cart_items')
        .insert({
          cart_id: cartId,
          id_inventory_item: product.id_item,
          id_batch: idBatch,
          id_area: idArea,
          sku: product.sku || product.item,
          name: product.item,
          price: product.price_retail_adult_use || product.price_retail || 0,
          quantity,
          product_data: product as any,
        });

      if (error) {
        console.error('[CartManager] Error inserting item:', error);
        throw error;
      }
      console.log('[CartManager] Item inserted successfully');
    }
  }

  static async updateItemQuantity(itemId: string, quantity: number): Promise<void> {
    if (quantity <= 0) {
      await this.removeItem(itemId);
      return;
    }

    const { error } = await supabase
      .from('cart_items')
      .update({ quantity })
      .eq('id', itemId);

    if (error) throw error;
  }

  static async removeItem(itemId: string): Promise<void> {
    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('id', itemId);

    if (error) throw error;
  }

  static async getCart(userId?: string): Promise<Cart | null> {
    console.log('[CartManager] Getting cart for user:', userId);
    const cartId = await this.getOrCreateCart(userId);
    console.log('[CartManager] Cart ID:', cartId);

    const { data: cart, error: cartError } = await supabase
      .from('carts')
      .select('*')
      .eq('id', cartId)
      .single();

    if (cartError) {
      console.error('[CartManager] Error fetching cart:', cartError);
      throw cartError;
    }
    console.log('[CartManager] Cart loaded:', cart);

    const { data: items, error: itemsError } = await supabase
      .from('cart_items')
      .select('*')
      .eq('cart_id', cartId);

    if (itemsError) {
      console.error('[CartManager] Error fetching cart items:', itemsError);
      throw itemsError;
    }
    console.log('[CartManager] Cart items loaded:', items?.length || 0, 'items');

    return {
      ...cart,
      items: items || [],
    };
  }

  static async clearCart(userId?: string): Promise<void> {
    const cartId = await this.getOrCreateCart(userId);

    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('cart_id', cartId);

    if (error) throw error;
  }

  static async getCartCount(userId?: string): Promise<number> {
    const cart = await this.getCart(userId);
    if (!cart || !cart.items) return 0;
    return cart.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  static async getCartTotal(userId?: string): Promise<number> {
    const cart = await this.getCart(userId);
    if (!cart || !cart.items) return 0;
    return cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }
}
