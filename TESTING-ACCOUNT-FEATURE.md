# Testing the Customer Account & Order Tracking Feature

## Overview
Customers can now create accounts, sign in, and view their order history from the AllLeaves system.

## Step-by-Step Testing Instructions

### 1. Start the Development Server
The dev server should already be running. Visit your site in the browser.

### 2. Navigate to Account Page
- Click "My Account" in the navigation menu
- Or visit `/account` directly

### 3. Create a Test Account

**Option A: Sign Up with AllLeaves Customer ID (Recommended)**
1. Click the "Sign Up" tab
2. Fill in the form:
   - **First Name:** STEPHANIE
   - **Last Name:** NELSON
   - **Email:** test@example.com (use any email)
   - **Phone:** (518) 555-1234
   - **Password:** Choose a password (min 6 characters)
   - **AllLeaves Customer ID:** 1000
3. Click "Create Account"
4. You should be logged in automatically

**Option B: Sign Up Without Customer ID**
1. Follow the same steps but leave the AllLeaves Customer ID blank
2. After signup, you'll need to manually add the customer ID to the database

### 4. View Orders
1. Once logged in, you'll see your account dashboard
2. Click "View Orders" card
3. You should see a list of orders for customer ID 1000
   - Based on our test, there are 2 orders for this customer
4. Click on any order to view full details including:
   - Order items
   - Subtotal, tax, and total
   - Pickup date/time (if scheduled)
   - Payment status
   - Order status

### 5. Test Account Features
- **Profile Card:** Shows your email, name, and phone
- **Sign Out:** Logs you out and returns to login page
- **Navigation:** "My Account" link in header should be visible when logged in

## Known Test Data

### Available Customer IDs for Testing
From the AllLeaves API test, we found:
- **Customer ID 1000:** STEPHANIE NELSON (has 2 orders)
- You can check for other customer IDs by running: `node test-order-list.js`

### Sample Order Data
- Orders include items with product details, pricing, discounts, and taxes
- Order statuses: "New", "Processing", "Complete"
- Complete orders show payment status

## Database Verification

### Check if Customer Profile Was Created
You can verify the account was created in Supabase:
1. The `customer_profiles` table should have a new row
2. It should link the Supabase auth user ID to the AllLeaves customer ID

## Troubleshooting

### "Customer profile not found or not linked to AllLeaves"
- The account exists but doesn't have an AllLeaves customer ID
- Solution: Add the customer ID manually or create a new account with the ID

### No Orders Showing
- Verify the AllLeaves customer ID is correct (try 1000 for testing)
- Check that the customer actually has orders in the AllLeaves system
- Check browser console for API errors

### Authentication Errors
- Make sure you're logged in (check for redirect to /account login page)
- Try logging out and back in
- Check that Supabase environment variables are set correctly

## API Endpoints Being Used

### Edge Functions (Serverless)
1. **get-customer-orders**
   - Fetches all orders from AllLeaves `/api/order`
   - Filters by customer ID
   - Returns sorted list (newest first)

2. **get-order-detail**
   - Fetches specific order from AllLeaves `/api/order/{id}`
   - Verifies user owns the order
   - Returns full order details with items

### AllLeaves API Endpoints
- `POST /api/auth` - Authentication
- `GET /api/order` - List all orders
- `GET /api/order/{id}` - Get order details
- `GET /api/customer/{id}` - Get customer info

## Next Steps After Testing

1. **Production Setup:**
   - Ensure AllLeaves credentials are properly configured
   - Test with real customer accounts
   - Consider adding email verification (currently disabled)

2. **Additional Features to Consider:**
   - Password reset functionality
   - Order filtering/search
   - Downloadable receipts (PDF)
   - Order notifications
   - Customer profile editing

3. **Security Notes:**
   - All API calls go through authenticated edge functions
   - Users can only see their own orders
   - AllLeaves credentials are stored securely as environment variables
   - Row Level Security (RLS) is enabled on customer_profiles table
