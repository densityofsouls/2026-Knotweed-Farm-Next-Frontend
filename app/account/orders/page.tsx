'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, Package, ArrowLeft, Calendar, DollarSign, CheckCircle, Clock } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface Order {
  id_order: number;
  id_customer: number;
  id_status: number;
  status: string;
  type: string;
  use_type: string;
  items: any[];
  subtotal: number;
  tax: number;
  total: number;
  date_created: string;
  date_updated: string;
  pickup_date: string | null;
  pickup_time: string | null;
  paid_in_full: boolean;
  complete: boolean;
}

export default function OrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    checkAuthAndLoadOrders();
  }, []);

  async function checkAuthAndLoadOrders() {
    try {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        router.push('/account');
        return;
      }

      await loadOrders();
    } catch (error) {
      console.error('Error:', error);
      setError('Failed to load orders');
    } finally {
      setLoading(false);
    }
  }

  async function loadOrders() {
    try {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        throw new Error('Not authenticated');
      }

      const { data: orders, error: ordersError } = await supabase
        .from('orders')
        .select('*')
        .eq('customer_profile_id', user.id)
        .order('created_at', { ascending: false });

      if (ordersError) {
        throw ordersError;
      }

      const formattedOrders = orders?.map(order => ({
        id_order: order.id_order,
        id_customer: order.id_customer,
        id_status: 1,
        status: order.status || 'New',
        type: 'retail',
        use_type: 'adult',
        items: order.order_data?.items || [],
        subtotal: parseFloat(order.subtotal || '0'),
        tax: parseFloat(order.tax || '0'),
        total: parseFloat(order.total || '0'),
        date_created: order.created_at,
        date_updated: order.updated_at,
        pickup_date: order.pickup_date,
        pickup_time: order.pickup_time,
        paid_in_full: order.order_data?.paid_in_full || false,
        complete: order.order_data?.complete || false,
      })) || [];

      setOrders(formattedOrders);
    } catch (error: any) {
      console.error('Error loading orders:', error);
      setError(error.message || 'Failed to load orders');
    }
  }

  async function loadOrderDetail(orderId: number) {
    try {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        throw new Error('Not authenticated');
      }

      const { data: order, error: orderError } = await supabase
        .from('orders')
        .select('*')
        .eq('id_order', orderId)
        .eq('customer_profile_id', user.id)
        .maybeSingle();

      if (orderError) {
        throw orderError;
      }

      if (!order) {
        throw new Error('Order not found');
      }

      const formattedOrder = {
        id_order: order.id_order,
        id_customer: order.id_customer,
        id_status: 1,
        status: order.status || 'New',
        type: 'retail',
        use_type: 'adult',
        items: order.order_data?.items || [],
        subtotal: parseFloat(order.subtotal || '0'),
        tax: parseFloat(order.tax || '0'),
        total: parseFloat(order.total || '0'),
        date_created: order.created_at,
        date_updated: order.updated_at,
        pickup_date: order.pickup_date,
        pickup_time: order.pickup_time,
        paid_in_full: order.order_data?.paid_in_full || false,
        complete: order.order_data?.complete || false,
      };

      setSelectedOrder(formattedOrder);
    } catch (error: any) {
      console.error('Error loading order detail:', error);
      setError(error.message || 'Failed to load order details');
    }
  }

  function formatDate(dateString: string) {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }

  function formatCurrency(amount: number) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  }

  function getStatusColor(status: string) {
    switch (status.toLowerCase()) {
      case 'complete':
        return 'text-green-600';
      case 'new':
        return 'text-blue-600';
      case 'processing':
        return 'text-yellow-600';
      default:
        return 'text-gray-600';
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8F7F2] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#285A3C]" />
      </div>
    );
  }

  if (selectedOrder) {
    return (
      <div className="min-h-screen bg-[#F8F7F2] py-12">
        <div className="max-w-4xl mx-auto px-4">
          <Button
            onClick={() => setSelectedOrder(null)}
            variant="ghost"
            className="mb-6"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Orders
          </Button>

          <Card>
            <CardHeader>
              <CardTitle className="text-[#285A3C] flex items-center justify-between">
                <span>Order #{selectedOrder.id_order}</span>
                <span className={`text-lg ${getStatusColor(selectedOrder.status)}`}>
                  {selectedOrder.status}
                </span>
              </CardTitle>
              <CardDescription>
                Placed on {formatDate(selectedOrder.date_created)}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {selectedOrder.pickup_date && (
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-[#285A3C]" />
                  <span>
                    Pickup: {formatDate(selectedOrder.pickup_date)}
                    {selectedOrder.pickup_time && ` at ${selectedOrder.pickup_time}`}
                  </span>
                </div>
              )}

              <div>
                <h3 className="font-semibold text-[#285A3C] mb-3">Items</h3>
                {selectedOrder.items && selectedOrder.items.length > 0 ? (
                  <div className="space-y-2">
                    {selectedOrder.items.map((item: any, index: number) => (
                      <div
                        key={index}
                        className="flex justify-between items-center p-3 bg-white rounded border"
                      >
                        <div>
                          <p className="font-medium">{item.item || 'Product'}</p>
                          <p className="text-sm text-gray-600">
                            Quantity: {item.quantity || 1}
                          </p>
                        </div>
                        <p className="font-semibold">
                          {formatCurrency(item.price || 0)}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No items in this order</p>
                )}
              </div>

              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatCurrency(selectedOrder.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>{formatCurrency(selectedOrder.tax)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg text-[#285A3C]">
                  <span>Total</span>
                  <span>{formatCurrency(selectedOrder.total)}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm">
                {selectedOrder.paid_in_full ? (
                  <>
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-green-600 font-medium">Paid in Full</span>
                  </>
                ) : (
                  <>
                    <Clock className="h-4 w-4 text-yellow-600" />
                    <span className="text-yellow-600 font-medium">Payment Pending</span>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F7F2] py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-lora text-4xl font-bold text-[#285A3C] mb-2">
              My Orders
            </h1>
            <p className="text-[#1A1A1A]">
              View your order history and details
            </p>
          </div>
          <Button asChild variant="outline" className="border-[#285A3C] text-[#285A3C]">
            <Link href="/account">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Account
            </Link>
          </Button>
        </div>

        {error && (
          <Alert className="mb-6 border-red-500 bg-red-50">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {orders.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Package className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-600 mb-4">You haven't placed any orders yet</p>
              <Button asChild className="bg-[#285A3C] hover:bg-[#1d4229]">
                <Link href="/products">Browse Products</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <Card
                key={order.id_order}
                className="hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => loadOrderDetail(order.id_order)}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-[#285A3C]">
                      Order #{order.id_order}
                    </CardTitle>
                    <span className={`font-semibold ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </div>
                  <CardDescription>
                    {formatDate(order.date_created)}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4 text-[#285A3C]" />
                        <span className="font-semibold">{formatCurrency(order.total)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Package className="h-4 w-4 text-[#285A3C]" />
                        <span>{order.items?.length || 0} items</span>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-[#285A3C] text-[#285A3C] hover:bg-[#285A3C] hover:text-white"
                    >
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
