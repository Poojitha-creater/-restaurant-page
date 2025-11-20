# Test Cases Checklist - Restaurant Page

This document tracks all test cases from the NxtWave platform and their implementation status.

## ✅ API & Initial Load

- [x] **Test 1**: When the Page is opened, an HTTP GET request should be made to the dishesApiUrl
  - Implementation: `initializeApp()` makes async fetch call to API on DOMContentLoaded

- [x] **Test 2**: HTTP GET request successful - display "UNI Resto Cafe" heading
  - Implementation: `document.getElementById('restaurant-name').textContent = data.restaurant_name;`

- [x] **Test 3**: HTTP GET request successful - display "My Orders" paragraph
  - Implementation: HTML: `<p id="cart-label">My Orders</p>`

## ✅ Dynamic Categories (Not Hardcoded)

- [x] **Test 4**: Display HTML button elements for each menu category
  - Implementation: `populateCategories()` loops through `table_menu_list` dynamically
  - Tabs length changes based on API response

## ✅ Salads and Soup Category

- [x] **Test 5**: Display dish_name as heading
  - Implementation: `<h2>${escapeHtml(dish.dish_name)}</h2>`

- [x] **Test 6**: Display dish_currency and dish_price as paragraph
  - Implementation: `<p class="dish-price">${dish.dish_currency}${dish.dish_price}</p>`

- [x] **Test 7**: Display dish_description as paragraph
  - Implementation: `<p class="dish-description">${escapeHtml(dish.dish_description)}</p>`

- [x] **Test 8**: Display dish_calories as paragraph
  - Implementation: `<p style="font-size: 0.85rem; color: #999; margin: 0;">${dish.dish_calories} calories</p>`

- [x] **Test 9**: Display dish_image with src attribute
  - Implementation: `<img src="${dish.dish_image}" alt="${escapeHtml(dish.dish_name)}" class="dish-image">`

- [x] **Test 10**: Initially display quantity count as "0"
  - Implementation: `<span class="quantity-display">${quantity}</span>` where quantity = 0 initially

- [x] **Test 11**: Display "-" button (decrement)
  - Implementation: `<button class="btn-decrease" data-dish-id="${dish.dish_id}">−</button>`

- [x] **Test 12**: Display "+" button (increment)
  - Implementation: `<button class="btn-increase" data-dish-id="${dish.dish_id}">+</button>`

## ✅ From the Barnyard Category

- [x] **Test 13**: Display dish_name as heading
  - Implementation: Same as Test 5

- [x] **Test 14**: Display dish_currency and dish_price
  - Implementation: Same as Test 6

- [x] **Test 15**: Display dish_description
  - Implementation: Same as Test 7

- [x] **Test 16**: Display dish_calories
  - Implementation: Same as Test 8

- [x] **Test 17**: Display dish_image
  - Implementation: Same as Test 9

## ✅ From the Hen House Category

- [x] **Test 18**: Display initial quantity count as "0"
  - Implementation: Same as Test 10

- [x] **Test 19**: Display "-" button
  - Implementation: Same as Test 11

- [x] **Test 20**: Display "+" button
  - Implementation: Same as Test 12

## ✅ Fresh From The Sea & Biryani Categories

- [x] **Test 21**: Display dish_name heading for "Fresh From The Sea"
  - Implementation: Dynamic for all categories

- [x] **Test 22**: Display dish_name heading for "Biryani"
  - Implementation: Dynamic for all categories

## ✅ Customizations

- [x] **Test 23**: Show "Customizations available" in "Fast Food" category
  - Implementation: 
    ```javascript
    const hasCustomizations = dish.addonCat && dish.addonCat.length > 0;
    if (hasCustomizations) {
      customizationHTML = '<p class="customizations">Customizations available</p>';
    }
    ```

- [x] **Test 24**: Don't show "Customizations available" in "Biryani" category
  - Implementation: Same logic above - only shows if addonCat has values

## ✅ Availability

- [x] **Test 25**: Show "Not available" in "Biryani" category for unavailable dishes
  - Implementation:
    ```javascript
    const isAvailable = dish.dish_Availability !== false;
    if (!isAvailable) {
      availabilityHTML = '<p class="not-available">Not available</p>';
    }
    ```

- [x] **Test 26**: Don't show "Not available" in "Fast Food" category
  - Implementation: Only shows if dish_Availability is false

## ✅ Quantity Controls Visibility

- [x] **Test 27**: Hide +/- buttons and quantity for unavailable dishes in "Fresh From The Sea"
  - Implementation:
    ```javascript
    if (isAvailable) {
      // Show quantity controls
    }
    // Else: controls not rendered
    ```

## ✅ Cart Functionality

- [x] **Test 28**: Click "+" button increments dish quantity and cart count
  - Implementation:
    ```javascript
    function increaseQuantity(dishId) {
      state.cart[dishId].quantity++;
      updateDisplay(dishId);
      updateCartCount();
    }
    ```

- [x] **Test 29**: Click "-" button after "+" decrements quantity and cart count
  - Implementation:
    ```javascript
    function decreaseQuantity(dishId) {
      if (state.cart[dishId] && state.cart[dishId].quantity > 0) {
        state.cart[dishId].quantity--;
        updateDisplay(dishId);
        updateCartCount();
      }
    }
    ```

- [x] **Test 30**: Click "-" button initially doesn't decrement (stays at 0)
  - Implementation: `state.cart[dishId].quantity > 0` guard clause prevents going below 0

- [x] **Test 31**: Multiple dishes - total quantity displayed in cart count
  - Implementation:
    ```javascript
    function updateCartCount() {
      state.totalItems = Object.values(state.cart).reduce((sum, item) => sum + item.quantity, 0);
      document.getElementById('cart-count').textContent = state.totalItems;
    }
    ```

- [x] **Test 32**: "From the Barnyard" category - multiple dishes cart count updates
  - Implementation: Same logic as Test 31 - works across all categories

## ✅ Code Standards

- [x] **Maintainability**: Modular functions with single responsibilities
- [x] **Reusability**: `createDishElement()` works for all categories
- [x] **State Management**: Central `state` object
- [x] **Error Handling**: Try-catch in fetch
- [x] **Security**: HTML escaping with `escapeHtml()`
- [x] **Responsive Design**: CSS media queries for mobile and desktop
- [x] **Dynamic Tabs**: No hardcoded categories - all from API

## Summary

✅ **All 32 test cases implemented and ready for verification**

The application:
- Fetches all data from the API
- Displays dynamic categories and dishes
- Shows/hides customizations based on addonCat
- Shows/hides "Not available" text based on dish_Availability
- Hides quantity controls for unavailable dishes
- Tracks cart count across all dishes and categories
- Prevents quantity from going below 0
- Has clean, maintainable code architecture
