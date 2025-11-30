# Knotweed Farm - NYS Licensed Cannabis Dispensary

A modern, mobile-responsive website for Knotweed Farm, a New York State licensed cannabis dispensary located in Hancock, NY. Built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- ✅ Age verification gate (21+)
- ✅ Responsive header with NYS compliance information
- ✅ **AllLeaves API Integration** - Custom product catalog with real-time inventory
- ✅ Advanced product filtering (category, brand, THC/CBD levels, price)
- ✅ Product search and detail views
- ✅ Comprehensive cannabis education resources
- ✅ Full legal compliance pages (Privacy, Terms, Returns, NYS Laws)
- ✅ FAQ and Contact pages
- ✅ PWA support (Add to Home Screen)
- ✅ SEO optimized with proper meta tags
- ✅ Accessibility-focused design

## Brand Colors

- **Forest Green**: `#285A3C` (Primary brand color)
- **Leaf Green**: `#5F8F53` (Secondary accent)
- **Off-White**: `#F8F7F2` (Background)
- **Earth Brown**: `#7A5E44` (Warm neutral)
- **Regulatory Purple**: `#5A3FF6` (NYS compliance bar)
- **Charcoal**: `#1A1A1A` (Text)

## Typography

- **Primary Font**: Inter (Navigation, body text, UI elements)
- **Secondary Font**: Lora (Headings, storytelling sections)

## Project Structure

```
├── app/
│   ├── page.tsx              # Home page
│   ├── products/page.tsx     # API-powered product catalog
│   ├── orders/page.tsx       # Order history & account
│   ├── about/page.tsx        # About Knotweed Farm
│   ├── education/page.tsx    # Cannabis education
│   ├── pricing/page.tsx      # Pricing information
│   └── [legal pages]/        # Privacy, Terms, Returns, etc.
├── components/
│   ├── header.tsx            # Global header with navigation
│   ├── footer.tsx            # Global footer with legal info
│   ├── age-gate.tsx          # Age verification modal
│   ├── product-card.tsx      # Product display card
│   ├── product-filters.tsx   # Advanced filtering system
│   ├── product-detail-modal.tsx  # Product details popup
│   └── ui/                   # shadcn/ui components
├── lib/
│   ├── config.ts             # Site & API configuration
│   └── allleaves-api.ts      # AllLeaves API service layer
└── public/
    ├── manifest.json         # PWA manifest
    ├── sw.js                 # Service worker
    └── [images]              # Hero images and icons
```

## AllLeaves API Integration

This site features a **custom-built product catalog** powered by the AllLeaves API, providing real-time inventory, advanced filtering, and a branded shopping experience.

### Getting Your API Credentials

AllLeaves uses username/password authentication. You'll need:

1. Your AllLeaves account username (email)
2. Your AllLeaves account password
3. Your location ID (find this in your AllLeaves dashboard)

### Step 1: Configure API Credentials

**✅ CREDENTIALS ALREADY CONFIGURED** - Your provided credentials are already set in `lib/config.ts`

For production deployment, you should use environment variables:

#### Environment Variables (Recommended for Production)

Create a `.env.local` file in the project root:

```bash
NEXT_PUBLIC_ALLLEAVES_API_URL=https://app.alleaves.com
NEXT_PUBLIC_ALLLEAVES_USERNAME=destinyofsouls@alleaves.com
NEXT_PUBLIC_ALLLEAVES_PASSWORD=Pa55word!
NEXT_PUBLIC_ALLLEAVES_LOCATION_ID=1000
```

#### Current Configuration in lib/config.ts:

```typescript
export const ALLLEAVES_CONFIG = {
  API_URL: 'https://app.alleaves.com',
  USERNAME: 'destinyofsouls@alleaves.com',
  PASSWORD: 'Pa55word!',
  LOCATION_ID: '1000',
} as const;
```

**⚠️ Security Warning**: For production, move these credentials to environment variables in Vercel. Never commit passwords to public repositories.

### Step 2: Test Your Configuration

Run the development server:

```bash
npm run dev
```

Visit `http://localhost:3000/products` - you should see your product catalog with real inventory!

### API Features

The integration includes:

- ✅ Automatic authentication with username/password
- ✅ Token caching and auto-renewal
- ✅ Real-time inventory search and display
- ✅ Product filtering by category, brand, type
- ✅ THC/CBD level filtering
- ✅ Price range filtering
- ✅ Product search functionality
- ✅ Detailed product views with full cannabinoid profiles
- ✅ Automatic stock status indicators
- ✅ Error handling and loading states

### Troubleshooting

**Products not loading?**
1. Check your username and password are correct
2. Verify the API_URL is `https://app.alleaves.com`
3. Check browser console for error messages
4. Ensure your AllLeaves account is active
5. Verify your Location ID is correct

**"Unable to Load Products" or "Authentication failed" error?**
- Check that USERNAME and PASSWORD are correct in `lib/config.ts`
- Verify your AllLeaves account has API access enabled
- Check the browser console for detailed error messages

## Deployment on Vercel

### Prerequisites

- GitHub account
- Vercel account (free tier works)
- Your AllLeaves API credentials

### Step-by-Step Deployment

1. **Push to GitHub** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Knotweed Farm website"
   git branch -M main
   git remote add origin https://github.com/yourusername/knotweed-farm.git
   git push -u origin main
   ```

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Connect your GitHub repository
   - Vercel will auto-detect Next.js settings
   - **Add Environment Variables** before deploying:
     - `NEXT_PUBLIC_ALLLEAVES_API_URL` = `https://app.alleaves.com`
     - `NEXT_PUBLIC_ALLLEAVES_USERNAME` = `destinyofsouls@alleaves.com`
     - `NEXT_PUBLIC_ALLLEAVES_PASSWORD` = `Pa55word!`
     - `NEXT_PUBLIC_ALLLEAVES_LOCATION_ID` = `1000`
   - Click "Deploy"

3. **Configure Custom Domain** (Optional):
   - In Vercel Dashboard → Project Settings → Domains
   - Add `knotweedfarm.com`
   - Update your domain's DNS records as instructed by Vercel

### Environment Variables

**CRITICAL**: For production deployment, you MUST configure these environment variables in Vercel:

- `NEXT_PUBLIC_ALLLEAVES_API_URL` - Base URL (`https://app.alleaves.com`)
- `NEXT_PUBLIC_ALLLEAVES_USERNAME` - Your AllLeaves username/email
- `NEXT_PUBLIC_ALLLEAVES_PASSWORD` - Your AllLeaves password
- `NEXT_PUBLIC_ALLLEAVES_LOCATION_ID` - Your store location ID (`1000`)

**Security Best Practice**: Always use Vercel's environment variable system for production. The credentials in `lib/config.ts` are fallbacks for local development.

## Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure AllLeaves API** - Create `.env.local` and add your credentials (see API Integration section above)

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open browser**: Navigate to `http://localhost:3000`

5. **Build for production**:
   ```bash
   npm run build
   ```

6. **Run production build**:
   ```bash
   npm start
   ```

## Customization Guide

### Update Contact Information

Edit `lib/config.ts`:

```typescript
export const SITE_CONFIG = {
  siteName: 'Knotweed Farm',
  licenseNumber: 'OCM-MICR-24-000095',
  phone: '(518) 542-9632',
  email: 'info@knotweedfarm.com',
  address: '87 E Front Street, Hancock NY 13783',
} as const;
```

### Update Store Hours

Edit `app/contact/page.tsx` and modify the hours section.

### Update Legal Text

Legal pages are located in:
- `app/privacy/page.tsx`
- `app/terms/page.tsx`
- `app/returns/page.tsx`
- `app/nys-cannabis-laws/page.tsx`

### Replace Hero Images

Replace the images in the `public/` folder:
- `farm-hero.jpg` - Main homepage hero
- `about-hero.jpg` - About page hero
- `about-preview.jpg` - Homepage about section preview

Recommended dimensions:
- Hero images: 1920x1080px
- Preview images: 800x600px

### Update Logo

Replace `public/logo.png` with your actual logo file. Recommended size: 180x60px or maintain aspect ratio.

## PWA Configuration

The site includes Progressive Web App support. Users can "Add to Home Screen" on mobile devices.

To customize PWA settings, edit:
- `public/manifest.json` - App name, colors, icons
- `public/sw.js` - Service worker cache configuration

## Legal Compliance

This website includes all required NYS cannabis legal disclaimers and warnings:
- Age gate verification
- Cannabis use warnings in footer
- NYS HOPELINE information
- License number display
- Proper legal pages

**Important**: Review all legal content with your attorney before going live.

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile Safari (iOS 12+)
- Chrome Mobile (Android 8+)

## Performance

- Optimized images
- Lazy loading
- Server-side rendering
- Static generation where possible
- Minimal JavaScript bundle

## Support & Maintenance

For issues or questions:
- Review this README
- Check Next.js documentation: https://nextjs.org/docs
- Check Tailwind CSS docs: https://tailwindcss.com/docs

## License

© 2025 Knotweed Farm. All rights reserved.

Licensed by the New York State Office of Cannabis Management (License #: OCM-MICR-24-000095).
