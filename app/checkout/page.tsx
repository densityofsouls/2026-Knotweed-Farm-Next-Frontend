'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CartManager, CartItem } from '@/lib/cart';
import { allLeavesAPI } from '@/lib/allleaves-api';
import { supabase } from '@/lib/supabase';
import { ShoppingCart, Package, CreditCard } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function CheckoutPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [userId, setUserId] = useState<string | undefined>();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    pickupDate: '',
    pickupTime: '',
  });

  useEffect(() => {
    loadCheckoutData();
  }, []);

  const loadCheckoutData = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      setUserId(user?.id);

      if (user) {
        const { data: profile } = await supabase
          .from('customer_profiles')
          .select('*')
          .eq('id', user.id)
          .maybeSingle();

        if (profile) {
          setFormData(prev => ({
            ...prev,
            firstName: profile.name_first || '',
            lastName: profile.name_last || '',
            email: profile.email || '',
            phone: profile.phone || '',
          }));
        }
      }

      const cart = await CartManager.getCart(user?.id);
      setCartItems(cart?.items || []);
    } catch (error) {
      console.error('Error loading checkout data:', error);
      toast({
        title: 'Error',
        description: 'Failed to load checkout data',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.13;
  const total = subtotal + tax;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      toast({
        title: 'Cart Empty',
        description: 'Your cart is empty. Add items before checkout.',
        variant: 'destructive',
      });
      return;
    }

    setSubmitting(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();

      let customerProfileId = user?.id;
      let allLeavesCustomerId: number;

      if (user) {
        const { data: profile } = await supabase
          .from('customer_profiles')
          .select('*')
          .eq('id', user.id)
          .maybeSingle();

        if (profile && profile.id_customer_allleaves) {
          allLeavesCustomerId = profile.id_customer_allleaves;
        } else {
          const allLeavesCustomer = await allLeavesAPI.createCustomer({
            email: formData.email,
            name_first: formData.firstName,
            name_last: formData.lastName,
            phone: formData.phone,
          });

          allLeavesCustomerId = allLeavesCustomer.id_customer;

          if (profile) {
            await supabase
              .from('customer_profiles')
              .update({
                id_customer_allleaves: allLeavesCustomerId,
                name_first: formData.firstName,
                name_last: formData.lastName,
                phone: formData.phone,
              })
              .eq('id', user.id);
          }
        }
      } else {
        const allLeavesCustomer = await allLeavesAPI.createCustomer({
          email: formData.email,
          name_first: formData.firstName,
          name_last: formData.lastName,
          phone: formData.phone,
        });

        allLeavesCustomerId = allLeavesCustomer.id_customer;
      }

      const allLeavesOrder = await allLeavesAPI.createOrder({
        id_customer: allLeavesCustomerId,
        pickup_date: formData.pickupDate || null,
        pickup_time: formData.pickupTime || null,
      });

      for (const item of cartItems) {
        console.log('[Checkout] Adding item to order:', item.name, {
          id_item: item.id_inventory_item,
          id_batch: item.id_batch,
          id_area: item.id_area,
          qty: item.quantity
        });

        const orderItemData: any = {
          qty: item.quantity,
        };

        if (item.id_batch && item.id_area) {
          orderItemData.id_batch = item.id_batch;
          orderItemData.id_area = item.id_area;
        } else if (item.id_inventory_item) {
          orderItemData.id_item = item.id_inventory_item;
        } else {
          throw new Error(`Missing required item identifiers for ${item.name}`);
        }

        try {
          await allLeavesAPI.addItemToOrder(allLeavesOrder.id_order, orderItemData);
        } catch (itemError) {
          console.error('[Checkout] Error adding item to order:', item.name, itemError);
          throw new Error(`Failed to add ${item.name} to order. Please try again.`);
        }
      }

      const finalOrder = await allLeavesAPI.getOrder(allLeavesOrder.id_order);

      if (user) {
        const orderNumber = `ORD-${Date.now()}`;
        const { data: savedOrder } = await supabase
          .from('orders')
          .insert({
            customer_profile_id: user.id,
            id_order: finalOrder.id_order,
            id_customer: allLeavesCustomerId,
            order_number: orderNumber,
            status: finalOrder.status,
            subtotal: finalOrder.subtotal,
            tax: finalOrder.tax,
            total: finalOrder.total,
            pickup_date: formData.pickupDate || null,
            pickup_time: formData.pickupTime || null,
            order_data: finalOrder,
          })
          .select()
          .single();

        if (savedOrder) {
          for (const item of finalOrder.items) {
            await supabase.from('order_items').insert({
              order_id: savedOrder.id,
              id_item: item.id_item,
              sku: item.item,
              name: item.item,
              price: item.price,
              quantity: item.quantity,
              item_data: item,
            });
          }
        }
      }

      await CartManager.clearCart(user?.id);

      toast({
        title: 'Order Placed!',
        description: 'Your pickup reservation has been submitted successfully.',
      });

      router.push('/account/orders');
    } catch (error) {
      console.error('Error submitting order:', error);
      toast({
        title: 'Error',
        description: 'Failed to submit order. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#285A3C] mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6">
            <div className="text-center">
              <ShoppingCart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">Your Cart is Empty</h2>
              <p className="text-gray-600 mb-6">Add some products to continue</p>
              <Button onClick={() => router.push('/products')}>
                Browse Products
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-[#285A3C] mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>

                  <div className="pt-4 border-t">
                    <h3 className="font-semibold mb-4">Pickup Details (Optional)</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="pickupDate">Preferred Date</Label>
                        <Input
                          id="pickupDate"
                          type="date"
                          value={formData.pickupDate}
                          onChange={(e) => setFormData({ ...formData, pickupDate: e.target.value })}
                          min={new Date().toISOString().split('T')[0]}
                        />
                      </div>
                      <div>
                        <Label htmlFor="pickupTime">Preferred Time</Label>
                        <Input
                          id="pickupTime"
                          type="time"
                          value={formData.pickupTime}
                          onChange={(e) => setFormData({ ...formData, pickupTime: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-[#285A3C] hover:bg-[#1f4430] text-white"
                    size="lg"
                    disabled={submitting}
                  >
                    <CreditCard className="mr-2 h-5 w-5" />
                    {submitting ? 'Processing...' : 'Place Order'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span>
                        {item.quantity}x {item.name}
                      </span>
                      <span className="font-medium">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Estimated Tax (13%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-2 border-t">
                    <span>Total</span>
                    <span className="text-[#285A3C]">${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4 text-sm">
                  <p className="font-semibold mb-2">Pickup Location:</p>
                  <p className="text-gray-700">
                    87 E Front Street<br />
                    Hancock, NY 13783
                  </p>
                  <p className="mt-3 text-xs text-gray-600">
                    Payment will be collected at pickup. Valid ID (21+) required.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
