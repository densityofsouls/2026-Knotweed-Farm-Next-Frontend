/*
  # Product Images Storage

  1. New Tables
    - `product_images`
      - `id` (uuid, primary key)
      - `product_name` (text) - Product name from AllLeaves
      - `sku` (text) - Product SKU for matching
      - `image_url` (text) - CloudFront image URL
      - `brand` (text) - Brand name
      - `category` (text) - Product category
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on `product_images` table
    - Add policy for public read access (images are public)
    - Add policy for authenticated insert/update

  3. Indexes
    - Index on product_name for fast lookups
    - Index on sku for matching with API data
*/

-- Create product_images table
CREATE TABLE IF NOT EXISTS product_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_name text NOT NULL,
  sku text,
  image_url text NOT NULL,
  brand text,
  category text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;

-- Allow public read access to product images
CREATE POLICY "Public read access to product images"
  ON product_images
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Allow authenticated users to insert/update (for admin purposes)
CREATE POLICY "Authenticated users can insert product images"
  ON product_images
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update product images"
  ON product_images
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create indexes for fast lookups
CREATE INDEX IF NOT EXISTS idx_product_images_name ON product_images(product_name);
CREATE INDEX IF NOT EXISTS idx_product_images_sku ON product_images(sku);
CREATE INDEX IF NOT EXISTS idx_product_images_brand ON product_images(brand);
CREATE INDEX IF NOT EXISTS idx_product_images_category ON product_images(category);

-- Insert product images from CSV data
INSERT INTO product_images (product_name, sku, image_url, brand, category) VALUES
  ('Cali Honey Double Bubble 1G Cartridge', '810029767583', 'https://d1qjybsjlbmhj3.cloudfront.net/1761427940789-234663988-Double%20bubble%20Cart%20copy%202.jpg', 'Cali Honey', 'Vapes'),
  ('Cali Honey Gruntz 1G Cartridge', '810029767590', 'https://d1qjybsjlbmhj3.cloudfront.net/1758836735489-239041792-7631f6041f52aef19baba53225f9b2e0.avif', 'Cali Honey', 'Vapes'),
  ('Florist Farms Blueberry THC:CBN Gummy, 10mg, 10ct. pkg', '850038234195', 'https://d1qjybsjlbmhj3.cloudfront.net/1761588786811-355504996-RENDER_FF-Gummies-Blueberry-GreenTin-Flat.webp', 'Florist Farms', 'Edibles'),
  ('Florist Farms | 1g Live Resin Tank | Biscotti', '', 'https://d1qjybsjlbmhj3.cloudfront.net/1762832307076-913012223-FF_LRS-AIO_Biscotti.webp', 'Florist Farms', 'Vapes'),
  ('Florist Farms | 1g Live Resin Tank | Blue Dream', '850067737490', 'https://d1qjybsjlbmhj3.cloudfront.net/1761588205866-923687082-FF_LRS-AIO_BlueDream.webp', 'Florist Farms', 'Vapes'),
  ('Florist Farms | 1g Live Resin Tank | Triple Cake', '850067737834', 'https://d1qjybsjlbmhj3.cloudfront.net/1761588340299-438778993-FF_LRS-AIO_TripleCake.webp', 'Florist Farms', 'Vapes'),
  ('Florist Farms | Blueberry | 2pk | Gummies | 20mg', '850038234720', 'https://d1qjybsjlbmhj3.cloudfront.net/1761758860598-210483118-FF-2pk-Gummies-Blueberry-475.webp', 'Florist Farms', 'Edibles'),
  ('Florist Farms | Gorilla Glue | Vape Cartridge | 1g', '', 'https://d1qjybsjlbmhj3.cloudfront.net/1762881924917-262579613-FF-CDT-Cart-GorillaGlue.webp', 'Florist Farms', 'Vapes'),
  ('Flower - G41 - 3.5g', '688099829575', 'https://d1qjybsjlbmhj3.cloudfront.net/1755206256600-365911596-toptierflower2.png', 'Top Tier Reserve', 'Flower'),
  ('Flower - Mimosa-3.5g', '688099829582', 'https://d1qjybsjlbmhj3.cloudfront.net/1755204552826-976624658-toptierflower2.png', 'Top Tier Reserve', 'Flower'),
  ('Flower - Pop Tart - 3.5g', '688099829568', 'https://d1qjybsjlbmhj3.cloudfront.net/1755205548991-711650334-toptierflower2.png', 'Top Tier Reserve', 'Flower'),
  ('Flower Dime Bag - G41 - 1.0g', '688099829599', 'https://d1qjybsjlbmhj3.cloudfront.net/1755206384583-695125484-universal_dime_bag_1g_image_front.png', 'Top Tier Reserve', 'Flower'),
  ('Flower Dime Bag - Pop Tart - 1.0g', '688099829599', 'https://d1qjybsjlbmhj3.cloudfront.net/1755205906825-995157670-universal_dime_bag_1g_image_front.png', 'Top Tier Reserve', 'Flower'),
  ('Green Spectrum- Gumee-NIGHT BERRY CHEWS-20pk', '699838516786', 'https://d1qjybsjlbmhj3.cloudfront.net/1755208478910-977961345-Night%20Berry.png', 'Emerald City NY', 'Edibles'),
  ('Green Spectrums Astro Cubes-Mango Tajin', '000000001236', 'https://d1qjybsjlbmhj3.cloudfront.net/1759601635308-363497723-1758743450940_product_images_04603f5d-dee3-49d1-9f21-86346b57291f_f457fb03-dfd5-4404-9df7-44a56765c7c4_original.avif', 'Emerald City NY', 'Edibles'),
  ('Green Spectrums Banana Choc-Lit 7pk', '699838517028', 'https://d1qjybsjlbmhj3.cloudfront.net/1755207937139-42341794-bananna%20choc.png', 'Emerald City NY', 'Edibles'),
  ('Hashtag Honey Apples and Bananas 2G Vape', '810029768702', 'https://d1qjybsjlbmhj3.cloudfront.net/1758836224733-129990869-Apples-%26-Bananas-Disposable-Mocks.png', 'Hashtag Honey', 'Vapes'),
  ('Hashtag Honey Durban Poison 2G Vape', '810029767064', 'https://d1qjybsjlbmhj3.cloudfront.net/1758829205030-31801433-cce11e742695761742066d7002f01e9b.jpg', 'Hashtag Honey', 'Vapes'),
  ('Hashtag Honey Grape Live Resin Gummy 10mg', '810029766142', 'https://d1qjybsjlbmhj3.cloudfront.net/1758838989439-950928750-DSC04531.jpg', 'Hashtag Honey', 'Edibles'),
  ('Hashtag Honey Green Apple Live Resin Gummy 10mg', '810029766111', 'https://d1qjybsjlbmhj3.cloudfront.net/1758839733264-491370921-DSC04085.jpg', 'Hashtag Honey', 'Edibles'),
  ('Hashtag Honey Harlem Haze 2G Vape', '810029767033', 'https://d1qjybsjlbmhj3.cloudfront.net/1758836050011-520903676-43eff0c9df729d5244bbd8519926ad1f.jpg', 'Hashtag Honey', 'Vapes'),
  ('Hashtag Honey Jokerz 2G Vape', '810029768719', 'https://d1qjybsjlbmhj3.cloudfront.net/1758835569310-17556929-145c714690909516_1758215137254-729258407-23423423455552342342.avif', 'Hashtag Honey', 'Vapes'),
  ('Hashtag Honey Mango Live Resin Gummy 10mg', '810029766135', 'https://d1qjybsjlbmhj3.cloudfront.net/1761427599721-73071611-DSC04533.jpg', 'Hashtag Honey', 'Edibles'),
  ('Hashtag Honey NYC Diesel 2G Vape', '810029767057', 'https://d1qjybsjlbmhj3.cloudfront.net/1758835868773-73855850-4b49739f7e56551a45d748b329f30d4d.avif', 'Hashtag Honey', 'Vapes'),
  ('Hashtag Honey Northern Lights 2G Vape', '810029767040', 'https://d1qjybsjlbmhj3.cloudfront.net/1758830510133-260904540-cab191eae737f02f_1743617768476-362958565-145c714690909516_1743517824849-581237457-347346736.avif', 'Hashtag Honey', 'Vapes'),
  ('Hashtag Honey Super Jack 1G Vape', '810029765398', 'https://d1qjybsjlbmhj3.cloudfront.net/1761427251418-973283057-Super-Jack-Disposable-Mocks.png', 'Hashtag Honey', 'Vapes'),
  ('Hashtag Honey Super Lemon Haze 2G Vape', '810029768696', 'https://d1qjybsjlbmhj3.cloudfront.net/1758834792130-971005061-2ad3b22b6cfc01312df4d4895258c938.jpg', 'Hashtag Honey', 'Vapes'),
  ('Hashtag Honey Tropical Punch Live Resin Gummy 10mg', '810029766081', 'https://d1qjybsjlbmhj3.cloudfront.net/1761427743706-708335856-DSC04542.png', 'Hashtag Honey', 'Edibles'),
  ('Hashtag Honey Wedding Cake 1G Vape', '810029765404', 'https://d1qjybsjlbmhj3.cloudfront.net/1758836587899-68380987-8737e3263ea62bb66cac9c04744e6e71.avif', 'Hashtag Honey', 'Vapes'),
  ('Hashtag Honey Zoap 2G Vape', '810029768689', 'https://d1qjybsjlbmhj3.cloudfront.net/1758835272762-961664951-e46d83c4bee4223708f41c7502db1f8e.avif', 'Hashtag Honey', 'Vapes'),
  ('Head & Heal THC:CBN:CBD Tincture, Sleep Blend - 300mg THC, 1oz Bottle', '850001020619', 'https://d1qjybsjlbmhj3.cloudfront.net/1761587754505-300393143-07ddb7bae4aa0d4e7afc733fa1df476e.avif', 'Head and Heal', 'Edibles'),
  ('High Falls Bliss-15ml-Tincture', '850052264246', 'https://d1qjybsjlbmhj3.cloudfront.net/1755208980361-57866029-BLISS%20DROPS.png', 'High Falls Canna', 'Edibles'),
  ('High Falls Chill-15ml-Tincture', '850052264239', 'https://d1qjybsjlbmhj3.cloudfront.net/1755209160437-581574927-CHILL%20DROPS.png', 'High Falls Canna', 'Edibles'),
  ('High Falls Pomegranate Chill-2024-Bottle (20ct)-Gummies', '856287008815', 'https://d1qjybsjlbmhj3.cloudfront.net/1755208675859-557205860-pomg%20chill.png', 'High Falls Canna', 'Edibles'),
  ('High Falls Raspberry Purple-2024-Bottle (20ct)-Gummies', '856287008822', 'https://d1qjybsjlbmhj3.cloudfront.net/1755208772469-695018202-raspberry%20gummies.png', 'High Falls Canna', 'Edibles'),
  ('High Falls Sleep-15ml-Tincture', '850052264222', 'https://d1qjybsjlbmhj3.cloudfront.net/1755209228233-908727246-SLEEP%20DROPS.png', 'High Falls Canna', 'Edibles'),
  ('High Falls Super Mobility- 15ml- Tincture', '850052264253', 'https://d1qjybsjlbmhj3.cloudfront.net/1755209069606-47834325-KNOT%20WEED%20PRODUCT%20SUPER%20MOBILITY%20DROPS.png', 'High Falls Canna', 'Edibles'),
  ('Keif/Hash-G41-2g', '688099829650', 'https://d1qjybsjlbmhj3.cloudfront.net/1755206789473-8771464-universal_kief_2g_image_front.png', 'Top Tier Reserve', 'Kief/Hash'),
  ('Mountain High Blue Raspberry Lollipop 10mg', '810029768207', 'https://d1qjybsjlbmhj3.cloudfront.net/1758838549246-543137087-BlueRaspberry.jpg', 'Mountain High', 'Edibles'),
  ('Mountain High Cherry Lollipop 10mg', '810029768191', 'https://d1qjybsjlbmhj3.cloudfront.net/1758838812083-767024973-Cherry%20Sucker.jpg', 'Mountain High', 'Edibles'),
  ('Mountain High Watermelon Lollipop 10mg', '810029768214', 'https://d1qjybsjlbmhj3.cloudfront.net/1761427130912-85364191-WaterMelonSucker.jpg', 'Mountain High', 'Edibles'),
  ('Omerta- AK47 Vape Cart-0.5g', '699838516731', 'https://d1qjybsjlbmhj3.cloudfront.net/1755207739112-871899753-sour%20diesel%20vape%20pen.png', 'Emerald City NY', 'Vapes'),
  ('Omerta-Sour Diesel Vape Cart -0.5g', '699838516748', 'https://d1qjybsjlbmhj3.cloudfront.net/1755207650648-686925892-sour%20diesel%20vape%20pen%20%281%29.png', 'Emerald City NY', 'Vapes'),
  ('Pre-Roll - G41 - 1g', '688099829629', 'https://d1qjybsjlbmhj3.cloudfront.net/1755206086112-861083500-universal_pre-roll_1.5g_image_front.png', 'Top Tier Reserve', 'Pre-Rolls'),
  ('Pre-Roll - Mimosa - 1g', '688099829636', 'https://d1qjybsjlbmhj3.cloudfront.net/1755204603837-209524008-universal_pre-roll_1.5g_image_front.png', 'Top Tier Reserve', 'Pre-Rolls'),
  ('Pre-Roll - Pop Tarts - 1g', '688099829612', 'https://d1qjybsjlbmhj3.cloudfront.net/1755205312810-474259580-universal_pre-roll_1.5g_image_front.png', 'Top Tier Reserve', 'Pre-Rolls'),
  ('Tune | THC Seltzer | Black Cherry | 12oz Single Can', '850001020671', 'https://d1qjybsjlbmhj3.cloudfront.net/1759941156535-217998292-Tune_THC-Black-Cherry_Can_Render_StylizedBG_081023-KP_1024x1024.webp', 'Tune THC Seltzer', 'Edibles'),
  ('Tune | THC Seltzer | Blackberry Cardamom| 12oz Single Can', '850001020688', 'https://d1qjybsjlbmhj3.cloudfront.net/1759940472457-867923731-Tune_THC-Blackb-Card_Can_Render_StylizedBG_081023-KP_111554e2-6231-4fec-a536-1326223b5518_1024x1024.webp', 'Tune THC Seltzer', 'Edibles'),
  ('Tune | THC Seltzer | Raspberry Lime | 12oz Single Can', '850001020695', 'https://d1qjybsjlbmhj3.cloudfront.net/1759941459872-860569344-Tune_THC-Rasp-Lime_Can_Render_StylizedBG_081023-KP_1024x1024.webp', 'Tune THC Seltzer', 'Edibles'),
  ('Tune | THC Seltzer | Sicilian Lemon and Rose | 12oz Single Can', '850001020701', 'https://d1qjybsjlbmhj3.cloudfront.net/1759941552754-645007827-Tune_THC-Lemon-Rose_Can_Render_StylizedBG_081023-KP_ac099ebd-02fa-4c92-9b6c-8324604769cd_1024x1024.webp', 'Tune THC Seltzer', 'Edibles')
ON CONFLICT DO NOTHING;