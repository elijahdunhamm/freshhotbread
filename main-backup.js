// Wait for DOM to load
document.addEventListener("DOMContentLoaded", function() {
  
  // HAMBURGER MENU
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", function(e) {
      e.preventDefault();
      e.stopPropagation();
      navLinks.classList.toggle("active");
    });
    
    // Close menu when clicking a link
    navLinks.querySelectorAll("a").forEach(function(link) {
      link.addEventListener("click", function() {
        navLinks.classList.remove("active");
      });
    });
  }

  // CART ELEMENTS
  const addToCartBtn = document.querySelector('.add-to-cart');
  const quantitySelect = document.getElementById('quantity');
  const cartItems = document.getElementById('cart-items');
  const cartTotal = document.getElementById('cart-total');
  const cartEmptyMsg = document.querySelector('.cart-empty');
  const selectedPriceDisplay = document.getElementById('selected-price');
  const cartToggle = document.getElementById("cart-toggle");
  const miniCart = document.getElementById("mini-cart");

  // CART DATA
  let cart = [];
  let total = 0;

  // UPDATE CART DISPLAY
  function updateCartDisplay() {
    // UPDATE CART DOT SIGNAL
    const cartDot = document.getElementById('cart-dot');
    if (cartDot) {
      if (cart.length > 0) {
        cartDot.classList.add('show');
      } else {
        cartDot.classList.remove('show');
      }
    }

    cartItems.innerHTML = "";

    if (cart.length === 0) {
      cartEmptyMsg.style.display = "block";
    } else {
      cartEmptyMsg.style.display = "none";
    }

    cart.forEach(function(item) {
      const li = document.createElement('li');
      li.classList.add("cart-item");
      li.innerHTML = '<span>' + item.quantityText + '</span><button class="remove-btn" data-id="' + item.id + '">X</button>';
      cartItems.appendChild(li);
    });

    cartTotal.textContent = total.toFixed(2);
  }

  // ADD TO CART
  if (addToCartBtn && quantitySelect) {
    addToCartBtn.addEventListener('click', function() {
      const quantityText = quantitySelect.options[quantitySelect.selectedIndex].text;
      const price = parseFloat(quantitySelect.value);

      const item = { 
        id: Date.now(), 
        quantityText: quantityText, 
        price: price 
      };

      cart.push(item);
      total += price;
      updateCartDisplay();

      // Show "Added" feedback
      addToCartBtn.classList.add('added');
      const originalText = addToCartBtn.textContent;
      addToCartBtn.textContent = 'Added ✓';
      
      setTimeout(function() {
        addToCartBtn.classList.remove('added');
        addToCartBtn.textContent = originalText;
      }, 1500);
    });
  }

  // REMOVE FROM CART
  if (cartItems) {
    cartItems.addEventListener("click", function(e) {
      if (e.target.classList.contains("remove-btn")) {
        const id = Number(e.target.dataset.id);
        const item = cart.find(function(i) { return i.id === id; });
        
        if (item) {
          total -= item.price;
          cart = cart.filter(function(i) { return i.id !== id; });
          updateCartDisplay();
        }
      }
    });
  }

  // UPDATE PRICE DISPLAY
  if (quantitySelect && selectedPriceDisplay) {
    quantitySelect.addEventListener('change', function() {
      const priceVal = parseFloat(quantitySelect.value).toFixed(2);
      selectedPriceDisplay.textContent = priceVal;
    });
  }

  // TOGGLE CART
  if (cartToggle && miniCart) {
    cartToggle.addEventListener("click", function() {
      miniCart.classList.toggle("show");
    });
  }

});