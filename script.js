// ======================================================
// SHOEASE - COMPLETE E-COMMERCE JAVASCRIPT
// 17 PRODUCTS | SEARCH | FILTERS | CART | CHECKOUT
// ======================================================

// 1. PRODUCT DATABASE - ALL 17 PRODUCTS

const products = [
  {
    id: 1,
    name: "Classic Beige Blazer",
    category: "Fashion",
    price: 4500,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600",
    description: "Elegant blazer for a sophisticated look.",
  },
  {
    id: 2,
    name: "Women's Summer Dress",
    category: "Fashion",
    price: 3200,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600",
    description: "Beautiful dress for every occasion.",
  },
  {
    id: 3,
    name: "Men's Casual Shirt",
    category: "Fashion",
    price: 2500,
    image: "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?w=600",
    description: "Comfortable everyday casual shirt.",
  },
  {
    id: 4,
    name: "Luxury Handbag",
    category: "Fashion",
    price: 5500,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    description: "A stylish handbag for everyday elegance.",
  },
  {
    id: 5,
    name: "Classic Sunglasses",
    category: "Fashion",
    price: 1800,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    description: "Modern sunglasses with a timeless design.",
  },
  {
    id: 6,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 6500,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    description: "Enjoy quality sound wherever you go.",
  },
  {
    id: 7,
    name: "Smart Watch",
    category: "Electronics",
    price: 4800,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    description: "Stay connected and track your activities.",
  },
  {
    id: 8,
    name: "Digital Camera",
    category: "Electronics",
    price: 18000,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600",
    description: "Capture your favourite moments.",
  },
  {
    id: 9,
    name: "Wireless Speaker",
    category: "Electronics",
    price: 3500,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
    description: "Portable speaker with powerful sound.",
  },
  {
    id: 10,
    name: "White Sneakers",
    category: "Shoes",
    price: 4200,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    description: "Clean and comfortable everyday sneakers.",
  },
  {
    id: 11,
    name: "Classic Leather Shoes",
    category: "Shoes",
    price: 6000,
    image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=600",
    description: "Smart shoes for formal occasions.",
  },
  {
    id: 12,
    name: "Women's Heels",
    category: "Shoes",
    price: 3800,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600",
    description: "Elegant heels for a stylish appearance.",
  },
  {
    id: 13,
    name: "Sport Running Shoes",
    category: "Shoes",
    price: 5200,
    image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600",
    description: "Lightweight shoes for active days.",
  },
  {
    id: 14,
    name: "Minimalist Wrist Watch",
    category: "Accessories",
    price: 2800,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600",
    description: "A simple and elegant wrist watch.",
  },
  {
    id: 15,
    name: "Leather Wallet",
    category: "Accessories",
    price: 1500,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600",
    description: "Compact wallet with a classic finish.",
  },
  {
    id: 16,
    name: "Gold Necklace",
    category: "Accessories",
    price: 2200,
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600",
    description: "A beautiful accessory for any outfit.",
  },
  {
    id: 17,
    name: "Luxury Backpack",
    category: "Accessories",
    price: 3900,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    description: "A practical backpack with a modern design.",
  },
];

// 2. APPLICATION STATE

let cart = [];
let selectedCategory = "All";

// 3. GET HTML ELEMENTS

const productList = document.getElementById("product-list");
const searchInput = document.getElementById("search-input");
const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

// 4. FORMAT PRICES IN KENYAN SHILLINGS

function formatPrice(price) {
  return "KSh " + Number(price).toLocaleString("en-KE");
}

// 5. DISPLAY PRODUCTS

function displayProducts(productArray) {
  if (!productList) {
    console.error("HTML element #product-list was not found.");
    return;
  }

  productList.innerHTML = "";

  if (productArray.length === 0) {
    productList.innerHTML = `
            <div class="col-12 text-center py-5">
                <h4>No products found</h4>
                <p>Try another search or category.</p>
            </div>
        `;
    return;
  }

  productArray.forEach((product) => {
    const productCard = document.createElement("div");

    productCard.className = "col-lg-3 col-md-4 col-sm-6 mb-4";

    productCard.innerHTML = `
            <div class="product-card h-100">

                <div class="product-image">
                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                        onerror="this.onerror=null;this.src='https://placehold.co/600x600?text=ShopEase';"
                    >
                </div>

                <div class="product-info p-3">

                    <span class="product-category">
                        ${product.category}
                    </span>

                    <h5>${product.name}</h5>

                    <p>${product.description}</p>

                    <div class="d-flex justify-content-between align-items-center">

                        <strong>${formatPrice(product.price)}</strong>

                        <button
                            class="btn btn-dark add-to-cart"
                            data-id="${product.id}"
                            type="button"
                        >
                            Add to Cart
                        </button>

                    </div>

                </div>

            </div>
        `;

    productList.appendChild(productCard);
  });
}

// 6. SEARCH AND CATEGORY FILTERING

function filterProducts() {
  const searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : "";

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category.toLowerCase() === selectedCategory.toLowerCase();

    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  displayProducts(filteredProducts);
}

// 7. CATEGORY BUTTONS

document.querySelectorAll(".filter-btn").forEach((button) => {
  button.addEventListener("click", function () {
    selectedCategory = this.dataset.category || "All";

    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.classList.remove("active");
    });

    this.classList.add("active");

    filterProducts();
  });
});

// 8. SEARCH INPUT EVENT

if (searchInput) {
  searchInput.addEventListener("input", filterProducts);
}

// 9. ADD PRODUCTS TO CART

if (productList) {
  productList.addEventListener("click", function (event) {
    const button = event.target.closest(".add-to-cart");

    if (!button) return;

    const productId = Number(button.dataset.id);

    const product = products.find((item) => item.id === productId);

    if (!product) return;

    const existingItem = cart.find((item) => item.id === productId);

    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.push({
        ...product,
        quantity: 1,
      });
    }

    updateCart();

    button.textContent = "Added!";

    setTimeout(() => {
      button.textContent = "Add to Cart";
    }, 900);
  });
}

// 10. DISPLAY CART ITEMS

function renderCart() {
  if (!cartItems) return;

  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML = `
            <p class="text-center py-3">
                Your cart is empty.
            </p>
        `;
    return;
  }

  cart.forEach((item) => {
    const cartRow = document.createElement("div");

    cartRow.className =
      "cart-item d-flex justify-content-between align-items-center gap-3 mb-3";

    cartRow.innerHTML = `
            <div>
                <h6>${item.name}</h6>
                <small>${formatPrice(item.price)}</small>
            </div>

            <div class="d-flex align-items-center gap-2">

                <button
                    type="button"
                    class="btn btn-sm btn-outline-dark quantity-minus"
                    data-id="${item.id}"
                >−</button>

                <span>${item.quantity}</span>

                <button
                    type="button"
                    class="btn btn-sm btn-outline-dark quantity-plus"
                    data-id="${item.id}"
                >+</button>

                <button
                    type="button"
                    class="btn btn-sm btn-outline-danger remove-item"
                    data-id="${item.id}"
                >Remove</button>

            </div>
        `;

    cartItems.appendChild(cartRow);
  });
}

// 11. CART BUTTON ACTIONS

if (cartItems) {
  cartItems.addEventListener("click", function (event) {
    const button = event.target.closest("button");

    if (!button) return;

    const productId = Number(button.dataset.id);

    const item = cart.find((product) => product.id === productId);

    if (!item) return;

    if (button.classList.contains("quantity-plus")) {
      item.quantity++;
    }

    if (button.classList.contains("quantity-minus")) {
      item.quantity--;

      if (item.quantity <= 0) {
        cart = cart.filter((product) => product.id !== productId);
      }
    }

    if (button.classList.contains("remove-item")) {
      cart = cart.filter((product) => product.id !== productId);
    }

    updateCart();
  });
}

// 12. UPDATE CART TOTALS

function updateCart() {
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  if (cartCount) {
    cartCount.textContent = totalItems;
  }

  if (cartTotal) {
    cartTotal.textContent = formatPrice(totalPrice);
  }

  renderCart();
  renderCheckoutSummary();
}

// 13. CLEAR CART

const clearCartButton = document.getElementById("clear-cart");

if (clearCartButton) {
  clearCartButton.addEventListener("click", function () {
    cart = [];

    updateCart();
  });
}

// 14. CHECKOUT SUMMARY

function renderCheckoutSummary() {
  const checkoutItems = document.getElementById("checkout-items");
  const checkoutItemCount = document.getElementById("checkout-item-count");
  const checkoutTotalPrice = document.getElementById("checkout-total-price");

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  if (checkoutItems) {
    checkoutItems.innerHTML = "";

    cart.forEach((item) => {
      const row = document.createElement("div");

      row.className = "d-flex justify-content-between mb-2";

      row.innerHTML = `
                <span>${item.name} × ${item.quantity}</span>
                <strong>${formatPrice(item.price * item.quantity)}</strong>
            `;

      checkoutItems.appendChild(row);
    });
  }

  if (checkoutItemCount) {
    checkoutItemCount.textContent = totalItems;
  }

  if (checkoutTotalPrice) {
    checkoutTotalPrice.textContent = formatPrice(totalPrice);
  }
}

// 15. PROCEED TO CHECKOUT

const checkoutButton = document.getElementById("go-to-checkout");

if (checkoutButton) {
  checkoutButton.addEventListener("click", function () {
    if (cart.length === 0) {
      alert("Your cart is empty. Please add a product first.");
      return;
    }

    const checkoutSection = document.getElementById("checkout");

    if (checkoutSection) {
      checkoutSection.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
}

// 16. CHECKOUT FORM SUBMISSION

const checkoutForm = document.getElementById("checkout-form");

if (checkoutForm) {
  checkoutForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    const customerName =
      document.getElementById("customer-name")?.value.trim() || "";

    const customerEmail =
      document.getElementById("customer-email")?.value.trim() || "";

    const customerPhone =
      document.getElementById("customer-phone")?.value.trim() || "";

    const customerTown =
      document.getElementById("customer-town")?.value.trim() || "";

    const customerAddress =
      document.getElementById("customer-address")?.value.trim() || "";

    const paymentMethod =
      document.getElementById("payment-method")?.value || "";

    if (
      !customerName ||
      !customerEmail ||
      !customerPhone ||
      !customerTown ||
      !customerAddress ||
      !paymentMethod
    ) {
      alert("Please complete all checkout fields.");
      return;
    }

    const orderNumber = "SE" + Date.now().toString().slice(-8);

    const totalPrice = cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );

    const confirmation = document.getElementById("order-confirmation");
    const orderNumberElement = document.getElementById("order-number");
    const confirmationDetails = document.getElementById("confirmation-details");

    if (orderNumberElement) {
      orderNumberElement.textContent = orderNumber;
    }

    if (confirmationDetails) {
      confirmationDetails.textContent =
        `Thank you, ${customerName}! Your order total is ${formatPrice(totalPrice)}. ` +
        `Delivery location: ${customerTown}. Payment: ${paymentMethod}.`;
    }

    if (confirmation) {
      confirmation.style.display = "block";
    }

    const checkoutRow = document.querySelector(".checkout-section .row");

    if (checkoutRow) {
      checkoutRow.style.display = "none";
    }

    cart = [];

    updateCart();

    checkoutForm.reset();

    if (confirmation) {
      confirmation.scrollIntoView({
        behavior: "smooth",
      });
    }

    alert("Your demo order has been placed successfully!");
  });
}

// 17. CONTINUE SHOPPING

const continueShoppingButton = document.getElementById("continue-shopping");

if (continueShoppingButton) {
  continueShoppingButton.addEventListener("click", function () {
    const confirmation = document.getElementById("order-confirmation");
    const checkoutRow = document.querySelector(".checkout-section .row");

    if (confirmation) {
      confirmation.style.display = "none";
    }

    if (checkoutRow) {
      checkoutRow.style.display = "";
    }

    const productsSection = document.getElementById("products");

    if (productsSection) {
      productsSection.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
}

// 18. NEWSLETTER FORM

const newsletterForm = document.getElementById("newsletter-form");

if (newsletterForm) {
  newsletterForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const newsletterEmail = document.getElementById("newsletter-email");

    if (!newsletterEmail || !newsletterEmail.value.trim()) {
      alert("Please enter your email address.");
      return;
    }

    alert("Thank you for subscribing to ShopEase!");

    newsletterForm.reset();
  });
}

// 19. INITIALIZE THE WEBSITE

displayProducts(products);

updateCart();

console.log("ShopEase successfully loaded!");
console.log("Total products:", products.length);
