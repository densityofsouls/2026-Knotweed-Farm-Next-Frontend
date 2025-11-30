# Testing the Pickup Reservation System

## Prerequisites
1. AllLeaves API credentials configured in `.env`
2. Supabase database connected
3. Development server running (`npm run dev`)

## Test Flow

### 1. Browse Products
1. Visit `http://localhost:3000/products`
2. You should see products from AllLeaves inventory
3. Each product card should display:
   - Product name and image
   - Price
   - THC/CBD content
   - "In Stock" badge if available

### 2. Add Items to Cart
1. Click on any product to open the detail modal
2. For in-stock items, you should see:
   - Quantity selector (+ and - buttons)
   - "Add to Cart" button
3. Adjust quantity (try 2-3 items)
4. Click "Add to Cart"
5. You should see a success toast: "Added to cart"
6. The cart icon in the header should show item count

### 3. View Shopping Cart
1. Click the shopping cart icon in the header
2. The cart panel should slide out from the right
3. Verify you see:
   - All added items with correct quantities
   - Price per item and totals
   - Quantity adjustment buttons (+ and -)
   - Remove item button (trash icon)
4. Try adjusting quantities in the cart
5. Try removing an item

### 4. Checkout Process
1. In the cart panel, click "Proceed to Checkout"
2. You should be redirected to `/checkout`
3. The checkout page should show:
   - Contact information form
   - Optional pickup date/time selectors
   - Order summary on the right with:
     - All cart items
     - Subtotal
     - Estimated tax (13%)
     - Total
   - Pickup location info

### 5. Submit Order (Without Account)
Fill out the form:
```
First Name: John
Last Name: Doe
Email: john.doe@test.com
Phone: (555) 123-4567
Pickup Date: [Tomorrow's date]
Pickup Time: 14:00
```

Click "Place Order"

**Expected Result:**
1. Processing indicator appears
2. Order is created in AllLeaves
3. Success toast: "Order Placed!"
4. Redirected to `/account/orders`
5. Order appears in the list

### 6. Verify in AllLeaves
1. Log into your AllLeaves web portal
2. Go to Orders section
3. You should see a new order with:
   - Status: "New"
   - Customer: John Doe
   - All items from your cart
   - Correct quantities and prices
   - Pickup date/time in notes

### 7. Test with Authentication (Optional)
1. Visit `/account` and sign up/sign in
2. Add items to cart
3. At checkout, your profile info should auto-fill
4. Submit order
5. View order history at `/account/orders`
6. You should see all your orders with details

## Common Test Scenarios

### Scenario 1: Empty Cart Checkout
1. Clear cart (remove all items)
2. Try to access `/checkout`
3. Should show "Your Cart is Empty" message
4. "Browse Products" button returns to products page

### Scenario 2: Multiple Items
1. Add 3-5 different products
2. Use different quantities (1, 2, 3, etc.)
3. Proceed through checkout
4. Verify all items appear correctly in AllLeaves

### Scenario 3: Cart Persistence
1. Add items to cart
2. Close browser tab
3. Reopen the site
4. Cart should still contain items (stored in Supabase)

### Scenario 4: Update Quantities
1. Add item with quantity 1
2. In cart panel, increase to 3
3. Go to checkout
4. Verify quantity is 3 in order summary
5. Submit order
6. Check AllLeaves - should show quantity 3

### Scenario 5: Pickup Scheduling
1. Select future date (e.g., 2 days from now)
2. Select time (e.g., 3:00 PM)
3. Submit order
4. Check AllLeaves order details for pickup info

## Troubleshooting

### Cart not updating?
- Open browser console (F12)
- Check for JavaScript errors
- Verify Supabase connection

### Items not appearing in AllLeaves?
- Check `.env` file has correct AllLeaves credentials
- Verify `ALLLEAVES_API_URL`, `ALLLEAVES_USERNAME`, `ALLLEAVES_PASSWORD`, `ALLLEAVES_LOCATION_ID`
- Check browser console for API errors
- Look for authentication failures

### Order submission fails?
Common issues:
1. **Customer creation fails**: Email might already exist in AllLeaves
2. **Item batch/area missing**: Some products might not have required AllLeaves fields
3. **Auth token expired**: Refresh page and try again

### Products not showing?
- Verify AllLeaves API is returning products
- Check `/products` page console logs
- Look for API authentication errors

## Data Verification Checklist

After each successful order:
- [ ] Order appears in AllLeaves with status "New"
- [ ] Customer record created/updated in AllLeaves
- [ ] All cart items added to AllLeaves order
- [ ] Quantities match what was in cart
- [ ] Prices match AllLeaves inventory prices
- [ ] Pickup date/time saved (if provided)
- [ ] Order saved in Supabase `orders` table (if authenticated)
- [ ] Cart cleared after successful order

## Database Queries for Verification

### Check cart contents:
```sql
SELECT c.*, ci.*
FROM carts c
LEFT JOIN cart_items ci ON c.id = ci.cart_id
ORDER BY c.created_at DESC;
```

### Check submitted orders:
```sql
SELECT o.*, oi.*
FROM orders o
LEFT JOIN order_items oi ON o.id = oi.order_id
ORDER BY o.created_at DESC;
```

### Check customer profiles:
```sql
SELECT * FROM customer_profiles
ORDER BY created_at DESC;
```

## Test Data Cleanup

To reset test data:

```sql
-- Clear carts
DELETE FROM cart_items;
DELETE FROM carts;

-- Clear orders (if testing with auth)
DELETE FROM order_items;
DELETE FROM orders;
```

## Success Criteria

The system is working correctly if:
1. ✅ Products load from AllLeaves API
2. ✅ Can add products to cart
3. ✅ Cart persists and updates in real-time
4. ✅ Can proceed to checkout with cart items
5. ✅ Form captures customer information
6. ✅ Order submits to AllLeaves successfully
7. ✅ Order appears in AllLeaves portal as "New"
8. ✅ Customer can view order history (if authenticated)
9. ✅ Cart clears after successful order
10. ✅ Success/error messages appear appropriately

## Next Steps After Testing

Once testing is complete:
1. Adjust tax rate if needed (currently 13%)
2. Customize pickup location details
3. Set up email notifications (future enhancement)
4. Configure pickup time availability
5. Add order status tracking
6. Test with real AllLeaves production data
