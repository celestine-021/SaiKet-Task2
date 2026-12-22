// Shopping cart counter
let cartCount = 0;

// Select all Add to Cart buttons
const cartButtons = document.querySelectorAll(".add-to-cart");

// Add click event to each button
cartButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    cartCount++;

    alert("Product added to cart successfully!");

    console.log("Items in cart: " + cartCount);
  });
});
