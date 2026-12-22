// ================= SHOPPING CART =================

// Initialize the shopping cart count
let cartCount = 0;

// Select all buttons with the add-to-cart class
const cartButtons = document.querySelectorAll(".add-to-cart");

// Select the cart counter in the navigation bar
const cartDisplay = document.getElementById("cart-count");

// ================= ADD TO CART FUNCTIONALITY =================

// Loop through every Add to Cart button
cartButtons.forEach(function (button) {
  // Listen for a click on each button
  button.addEventListener("click", function () {
    // Increase the cart count by one
    cartCount++;

    // Update the cart counter displayed on the webpage
    cartDisplay.textContent = cartCount;

    // Display a confirmation message
    alert("Product added to cart successfully!");

    // Display the current cart count in the browser console
    console.log("Items in cart: " + cartCount);
  });
});
