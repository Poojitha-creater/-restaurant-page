# Restaurant Page - Quick Setup Guide

## Files Overview

- **index.html** - Main HTML structure (semantic markup)
- **style.css** - Responsive styling (mobile-first)
- **script.js** - Application logic (ES6+, clean architecture)
- **package.json** - Project metadata
- **README.md** - Detailed documentation
- **TEST_CASES.md** - Test case tracking

## How to Test Locally

### Option 1: Python (Recommended)

```bash
# Navigate to project directory
cd restaurant-page

# Start local server
python -m http.server 8000

# Open browser
# http://localhost:8000
```

### Option 2: Node.js

```bash
cd restaurant-page
npx http-server
# Opens at http://localhost:8080
```

### Option 3: Direct File (Limited)

Simply open `index.html` in your browser - works but API calls may have CORS issues

## Testing the App

### 1. Verify Initial Load
- [ ] Page loads with "UNI Resto Cafe" heading
- [ ] "My Orders" text visible in header
- [ ] Cart count shows "0"
- [ ] Category tabs displayed dynamically

### 2. Test First Category (Salads and Soup)
- [ ] Dishes display with names, prices, descriptions, calories
- [ ] Dish images load correctly
- [ ] Quantity shows "0" initially
- [ ] +/- buttons visible

### 3. Test Quantity Controls
- [ ] Click "+" → quantity increases, cart count increases
- [ ] Click "-" → quantity decreases, cart count decreases
- [ ] Can't go below 0 (- button doesn't decrement from 0)

### 4. Test Other Categories
- [ ] **From the Barnyard**: Regular dishes display
- [ ] **Fast Food**: Shows "Customizations available" (has addonCat)
- [ ] **Biryani**: No "Customizations available" + shows "Not available"
- [ ] **Fresh From The Sea**: No +/- buttons (all unavailable)

### 5. Test Cart Across Categories
- [ ] Add items from different categories
- [ ] Cart count reflects total across all categories
- [ ] Switching categories doesn't reset quantities

## Deployment Options

### Netlify (Recommended - Free, Easy)

1. Push to GitHub
2. Connect GitHub repo to Netlify
3. Deploy (no build needed)
4. Live site in minutes

### Vercel

1. Push to GitHub
2. Import project in Vercel
3. Auto-deployed

### Heroku

1. Create `Procfile`:
   ```
   web: python -m http.server $PORT
   ```
2. Deploy:
   ```bash
   git push heroku main
   ```

## Key Implementation Details

### State Management
```javascript
const state = {
  cart: {},           // { dish_id: { name, price, quantity } }
  totalItems: 0,      // Total quantity across all dishes
  currentCategory: 0, // Active category index
  allCategories: []   // All categories from API
};
```

### API Flow
1. `DOMContentLoaded` → `initializeApp()`
2. Fetch from API
3. `populateCategories()` → Create buttons
4. `selectCategory()` → Display first category
5. `displayDishes()` → Loop and create elements

### Event Listeners
- Category buttons → `selectCategory()`
- "+" button → `increaseQuantity()`
- "-" button → `decreaseQuantity()`

## Troubleshooting

| Issue | Solution |
|-------|----------|
| CORS Error | Use local server (http-server or python -m) |
| Images not loading | Check internet connection for CDN images |
| Buttons not responding | Check browser console for errors |
| Cart count not updating | Check if JavaScript is enabled |

## Browser Compatibility

✅ Chrome/Brave  
✅ Firefox  
✅ Safari  
✅ Edge  
✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Contact & Support

For issues, check:
1. Browser console for errors (F12)
2. Network tab for API response
3. README.md for more details
