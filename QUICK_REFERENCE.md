# Quick Reference - Restaurant Page

## 🚀 Fast Start

```bash
# Step 1: Navigate to project
cd C:\Users\Bomma\Desktop\restaurant-page

# Step 2: Start local server
python -m http.server 8000

# Step 3: Open in browser
# Visit: http://localhost:8000
```

## 📋 What to Test

### Basic Flow
1. ✅ Page loads → "UNI Resto Cafe" displays
2. ✅ Category tabs appear below header
3. ✅ Dishes from first category display
4. ✅ Click category tab → content updates
5. ✅ Click "+" → quantity & cart count increase
6. ✅ Click "-" → quantity & cart count decrease

### Special Cases
- **Customizations**: Fast Food shows "Customizations available"
- **Not Available**: Biryani shows "Not available" for some items
- **Hidden Controls**: Fresh From The Sea has no +/- buttons

### Cart Behavior
- Quantity never goes below 0
- Cart count is sum of all quantities
- Data persists when switching categories

## 📂 File Reference

| File | Purpose |
|------|---------|
| `index.html` | Structure (uses semantic HTML) |
| `style.css` | Styling (responsive grid/flex) |
| `script.js` | Logic (state management + API) |
| `package.json` | Project info |
| `README.md` | Full docs |
| `SETUP_GUIDE.md` | Local testing guide |
| `TEST_CASES.md` | All 32 test cases |
| `IMPLEMENTATION.md` | What's implemented |

## 🔑 Key Implementation Points

```javascript
// API Call
fetch('https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details')

// State
const state = { cart: {}, totalItems: 0, allCategories: [] }

// Categories Dynamic
categories.forEach((cat, i) => { /* create buttons */ })

// Customizations
if (dish.addonCat && dish.addonCat.length > 0) { /* show text */ }

// Availability  
if (dish.dish_Availability === false) { /* show not available */ }

// Quantity Control
button.addEventListener('click', () => { /* update state */ })

// Cart Update
updateCartCount() → sum all quantities
```

## ❌ Common Issues & Fixes

| Problem | Solution |
|---------|----------|
| CORS error | Use local server (not file://) |
| Images not load | Check internet & CDN |
| Click not work | Check console for JS errors |
| Cart doesn't update | Verify state updates |

## 📞 Deployment Checklist

- [ ] All files in one folder
- [ ] `.git` initialized (`git init`)
- [ ] `.gitignore` set up
- [ ] Push to GitHub
- [ ] Connect to Netlify/Vercel
- [ ] Test live site
- [ ] Submit git URL & site URL

## 🎯 Success Criteria

✅ All 32 test cases pass  
✅ Code is clean & maintainable  
✅ Responsive on mobile & desktop  
✅ No console errors  
✅ Cart works correctly  
✅ Deployment working  

---

**Everything is ready to go!**
