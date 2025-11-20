// Global state management
const state = {
  cart: {},
  totalItems: 0,
  currentCategory: null,
  allCategories: []
};

// API Configuration
const apiUrl = 'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details';

// Initialize the application
async function initializeApp() {
  try {
    const response = await fetch(apiUrl);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    
    const data = await response.json();
    
    // Set restaurant name from API
    document.getElementById('restaurant-name').textContent = data.restaurant_name;
    
    // Store all categories
    state.allCategories = data.table_menu_list;
    
    // Populate menu categories dynamically
    populateCategories(data.table_menu_list);
    
    // Display first category by default
    if (data.table_menu_list.length > 0) {
      selectCategory(0, data.table_menu_list[0].category_dishes);
    }
  } catch (error) {
    console.error('Error initializing app:', error);
    document.getElementById('dishes-section').innerHTML = 
      '<p style="text-align:center;color:red;">Error loading menu. Please try again.</p>';
  }
}

// Populate category buttons dynamically (not hardcoded)
function populateCategories(categories) {
  const nav = document.getElementById('menu-categories');
  nav.innerHTML = '';
  
  categories.forEach((category, index) => {
    const button = document.createElement('button');
    button.textContent = category.menu_category;
    button.setAttribute('data-index', index);
    
    if (index === 0) {
      button.classList.add('active');
    }
    
    button.addEventListener('click', () => {
      selectCategory(index, category.category_dishes);
    });
    
    nav.appendChild(button);
  });
}

// Handle category selection
function selectCategory(index, dishes) {
  state.currentCategory = index;
  
  // Update active button styling
  document.querySelectorAll('nav button').forEach(btn => {
    btn.classList.remove('active');
  });
  document.querySelector(`nav button[data-index="${index}"]`).classList.add('active');
  
  // Display dishes for selected category
  displayDishes(dishes);
}

// Display dishes for selected category
function displayDishes(dishes) {
  const main = document.getElementById('dishes-section');
  main.innerHTML = '';
  
  if (!dishes || dishes.length === 0) {
    main.innerHTML = '<p style="text-align:center;">No dishes available</p>';
    return;
  }
  
  dishes.forEach(dish => {
    const dishElement = createDishElement(dish);
    main.appendChild(dishElement);
  });
}

// Create individual dish element with all required fields
function createDishElement(dish) {
  const dishDiv = document.createElement('div');
  dishDiv.className = 'dish';
  dishDiv.setAttribute('data-dish-id', dish.dish_id);
  
  // Initialize cart for this dish if not exists
  if (!state.cart[dish.dish_id]) {
    state.cart[dish.dish_id] = {
      name: dish.dish_name,
      price: dish.dish_price,
      quantity: 0
    };
  }
  
  const quantity = state.cart[dish.dish_id].quantity;
  const isAvailable = dish.dish_Availability !== false;
  const hasCustomizations = dish.addonCat && dish.addonCat.length > 0;
  
  // Build customization text if addons exist
  let customizationHTML = '';
  if (hasCustomizations) {
    customizationHTML = '<p class="customizations">Customizations available</p>';
  }
  
  // Build availability text if not available
  let availabilityHTML = '';
  if (!isAvailable) {
    availabilityHTML = '<p class="not-available">Not available</p>';
  }
  
  // Build quantity controls only if available
  let quantityControlsHTML = '';
  if (isAvailable) {
    quantityControlsHTML = `
      <div class="quantity-controls">
        <button class="btn-decrease" data-dish-id="${dish.dish_id}">−</button>
        <span class="quantity-display">${quantity}</span>
        <button class="btn-increase" data-dish-id="${dish.dish_id}">+</button>
      </div>
    `;
  }
  
  dishDiv.innerHTML = `
    <div class="dish-content">
      <h2>${escapeHtml(dish.dish_name)}</h2>
      <p class="dish-price">${dish.dish_currency}${dish.dish_price}</p>
      <p class="dish-description">${escapeHtml(dish.dish_description)}</p>
      <p style="font-size: 0.85rem; color: #999; margin: 0;">${dish.dish_calories} calories</p>
      ${customizationHTML}
      ${availabilityHTML}
      ${quantityControlsHTML}
    </div>
    <img src="${dish.dish_image}" alt="${escapeHtml(dish.dish_name)}" class="dish-image">
  `;
  
  // Add event listeners only if dish is available
  if (isAvailable) {
    dishDiv.querySelector('.btn-decrease').addEventListener('click', () => {
      decreaseQuantity(dish.dish_id);
    });
    
    dishDiv.querySelector('.btn-increase').addEventListener('click', () => {
      increaseQuantity(dish.dish_id);
    });
  }
  
  return dishDiv;
}

// Increase quantity for a dish
function increaseQuantity(dishId) {
  if (state.cart[dishId]) {
    state.cart[dishId].quantity++;
    updateDisplay(dishId);
    updateCartCount();
  }
}

// Decrease quantity for a dish (but not below 0)
function decreaseQuantity(dishId) {
  if (state.cart[dishId] && state.cart[dishId].quantity > 0) {
    state.cart[dishId].quantity--;
    updateDisplay(dishId);
    updateCartCount();
  }
}

// Update display for a specific dish
function updateDisplay(dishId) {
  const dishElement = document.querySelector(`.dish[data-dish-id="${dishId}"]`);
  if (dishElement) {
    const quantity = state.cart[dishId].quantity;
    const quantityDisplay = dishElement.querySelector('.quantity-display');
    if (quantityDisplay) {
      quantityDisplay.textContent = quantity;
    }
  }
}

// Update cart count in header
function updateCartCount() {
  state.totalItems = Object.values(state.cart).reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById('cart-count').textContent = state.totalItems;
}

// Utility function to escape HTML and prevent XSS
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Start the application when DOM is ready
document.addEventListener('DOMContentLoaded', initializeApp);
