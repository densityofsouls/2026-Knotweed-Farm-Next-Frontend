/**
 * AllLeaves API Configuration
 *
 * IMPORTANT: AllLeaves uses username/password authentication.
 * Replace these placeholder values with your actual credentials:
 * 1. API_URL - Base API URL (default: https://app.alleaves.com)
 * 2. USERNAME - Your AllLeaves account username/email
 * 3. PASSWORD - Your AllLeaves account password
 * 4. LOCATION_ID - Your store location ID (required for inventory)
 *
 * For production, use environment variables to keep credentials secure.
 */

export const ALLLEAVES_CONFIG = {
  // Base API URL - typically https://app.alleaves.com
  API_URL: process.env.NEXT_PUBLIC_ALLLEAVES_API_URL || 'https://app.alleaves.com',

  // Your AllLeaves account credentials
  USERNAME: process.env.NEXT_PUBLIC_ALLLEAVES_USERNAME || 'destinyofsouls@alleaves.com',
  PASSWORD: process.env.NEXT_PUBLIC_ALLLEAVES_PASSWORD || 'Pa55word!',

  // Your store location ID (required for inventory filtering)
  LOCATION_ID: process.env.NEXT_PUBLIC_ALLLEAVES_LOCATION_ID || '1000',

  // Account/orders URL for customer portal
  ACCOUNT_URL: 'https://example.com/allleaves-account',

  // Login URL for customers
  LOGIN_URL: 'https://example.com/allleaves-login',
} as const;

export const SITE_CONFIG = {
  siteName: 'Knotweed Farm',
  licenseNumber: 'OCM-MICR-24-000095',
  phone: '(518) 542-9632',
  email: 'info@knotweedfarm.com',
  address: '87 E Front Street, Hancock NY 13783',
} as const;
