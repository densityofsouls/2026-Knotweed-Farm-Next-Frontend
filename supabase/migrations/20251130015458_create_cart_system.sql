/*
  # Shopping Cart System

  ## Overview
  This migration creates the database schema for a complete shopping cart and order management system
  that integrates with the AllLeaves POS API.

  ## New Tables

  ### 1. `carts`
  Stores shopping cart sessions for customers
  - `id` (uuid, primary key)
  - `customer_profile_id` (uuid, nullable) - Links to customer_profiles if logged in
  - `session_id` (text) - For guest users
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)
  - `expires_at` (timestamptz) - Cart expiration (24 hours)

  ### 2. `cart_items`
  Individual items in shopping carts
  - `id` (uuid, primary key)
  - `cart_id` (uuid, foreign key to carts)
  - `id_inventory_item` (integer) - AllLeaves inventory item ID
  - `id_batch` (integer) - AllLeaves batch ID
  - `id_area` (integer) - AllLeaves area ID
  - `sku` (text) - Product SKU
  - `name` (text) - Product name
  - `price` (decimal) - Unit price
  - `quantity` (integer) - Quantity
  - `product_data` (jsonb) - Full product details snapshot
  - `created_at` (timestamptz)

  ### 3. `orders`
  Submitted orders that have been sent to AllLeaves
  - `id` (uuid, primary key)
  - `customer_profile_id` (uuid, foreign key to customer_profiles)
  - `id_order` (integer) - AllLeaves order ID
  - `id_customer` (integer) - AllLeaves customer ID
  - `order_number` (text) - Display-friendly order number
  - `status` (text) - Order status from AllLeaves
  - `subtotal` (decimal)
  - `tax` (decimal)
  - `total` (decimal)
  - `pickup_date` (date, nullable)
  - `pickup_time` (text, nullable)
  - `order_data` (jsonb) - Full order response from AllLeaves
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 4. `order_items`
  Line items for submitted orders
  - `id` (uuid, primary key)
  - `order_id` (uuid, foreign key to orders)
  - `id_item` (integer) - AllLeaves item ID
  - `sku` (text)
  - `name` (text)
  - `price` (decimal)
  - `quantity` (integer)
  - `item_data` (jsonb)

  ## Security
  - All tables have RLS enabled
  - Users can only access their own carts and orders
  - Guest users can access carts via session_id

  ## Indexes
  - Cart lookup by session_id
  - Order lookup by customer and order number
  - Performance indexes on foreign keys
*/

-- Create carts table
CREATE TABLE IF NOT EXISTS carts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_profile_id uuid REFERENCES customer_profiles(id) ON DELETE CASCADE,
  session_id text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  expires_at timestamptz DEFAULT (now() + interval '24 hours')
);

CREATE INDEX IF NOT EXISTS idx_carts_customer_profile ON carts(customer_profile_id);
CREATE INDEX IF NOT EXISTS idx_carts_session ON carts(session_id);
CREATE INDEX IF NOT EXISTS idx_carts_expires ON carts(expires_at);

ALTER TABLE carts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own cart"
  ON carts FOR SELECT
  TO authenticated
  USING (auth.uid() = customer_profile_id);

CREATE POLICY "Users can insert own cart"
  ON carts FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = customer_profile_id);

CREATE POLICY "Users can update own cart"
  ON carts FOR UPDATE
  TO authenticated
  USING (auth.uid() = customer_profile_id)
  WITH CHECK (auth.uid() = customer_profile_id);

CREATE POLICY "Users can delete own cart"
  ON carts FOR DELETE
  TO authenticated
  USING (auth.uid() = customer_profile_id);

-- Create cart_items table
CREATE TABLE IF NOT EXISTS cart_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  cart_id uuid REFERENCES carts(id) ON DELETE CASCADE NOT NULL,
  id_inventory_item integer,
  id_batch integer,
  id_area integer,
  sku text NOT NULL,
  name text NOT NULL,
  price decimal(10,2) NOT NULL,
  quantity integer NOT NULL DEFAULT 1,
  product_data jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_cart_items_cart ON cart_items(cart_id);

ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own cart items"
  ON cart_items FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM carts
      WHERE carts.id = cart_items.cart_id
      AND auth.uid() = carts.customer_profile_id
    )
  );

CREATE POLICY "Users can insert own cart items"
  ON cart_items FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM carts
      WHERE carts.id = cart_items.cart_id
      AND auth.uid() = carts.customer_profile_id
    )
  );

CREATE POLICY "Users can update own cart items"
  ON cart_items FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM carts
      WHERE carts.id = cart_items.cart_id
      AND auth.uid() = carts.customer_profile_id
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM carts
      WHERE carts.id = cart_items.cart_id
      AND auth.uid() = carts.customer_profile_id
    )
  );

CREATE POLICY "Users can delete own cart items"
  ON cart_items FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM carts
      WHERE carts.id = cart_items.cart_id
      AND auth.uid() = carts.customer_profile_id
    )
  );

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_profile_id uuid REFERENCES customer_profiles(id) ON DELETE CASCADE NOT NULL,
  id_order integer,
  id_customer integer,
  order_number text,
  status text DEFAULT 'New',
  subtotal decimal(10,2) DEFAULT 0,
  tax decimal(10,2) DEFAULT 0,
  total decimal(10,2) DEFAULT 0,
  pickup_date date,
  pickup_time text,
  order_data jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_orders_customer_profile ON orders(customer_profile_id);
CREATE INDEX IF NOT EXISTS idx_orders_id_order ON orders(id_order);
CREATE INDEX IF NOT EXISTS idx_orders_order_number ON orders(order_number);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own orders"
  ON orders FOR SELECT
  TO authenticated
  USING (auth.uid() = customer_profile_id);

CREATE POLICY "Users can insert own orders"
  ON orders FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = customer_profile_id);

CREATE POLICY "Users can update own orders"
  ON orders FOR UPDATE
  TO authenticated
  USING (auth.uid() = customer_profile_id)
  WITH CHECK (auth.uid() = customer_profile_id);

-- Create order_items table
CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES orders(id) ON DELETE CASCADE NOT NULL,
  id_item integer,
  sku text NOT NULL,
  name text NOT NULL,
  price decimal(10,2) NOT NULL,
  quantity integer NOT NULL,
  item_data jsonb DEFAULT '{}'
);

CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);

ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own order items"
  ON order_items FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM orders
      WHERE orders.id = order_items.order_id
      AND auth.uid() = orders.customer_profile_id
    )
  );

CREATE POLICY "Users can insert own order items"
  ON order_items FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM orders
      WHERE orders.id = order_items.order_id
      AND auth.uid() = orders.customer_profile_id
    )
  );

-- Function to clean up expired carts
CREATE OR REPLACE FUNCTION cleanup_expired_carts()
RETURNS void AS $$
BEGIN
  DELETE FROM carts WHERE expires_at < now();
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
