// --- Loading Overlay Logic ---
// We only want to show the loading overlay ONCE per session to avoid annoyance,
// OR on the Home page specifically.
// Let's settle on: Show it on every page load but make it cleaner?
// Or better: Check sessionStorage.

// Wait for DOM
document.addEventListener("DOMContentLoaded", () => {
  // Check if we should show the loader
  // If it's a first visit (sessionStorage empty), show it.
  // If we want it on every refresh as per original request, we keep it simple.
  // "Once the page loads... fade out".
  // The user requested: "make that loading animation the loading screen"
  // Usually implies for the whole site.

  // However, if navigating between pages (Home -> Store), a full 2s animation is annoying.
  // Let's try to be smart:
  // If navigation within the site (internal links), maybe we shouldn't show it?
  // But since these are separate HTML files, the browser reloads.
  // We can use sessionStorage to skip animation on subsequent page loads in the same session,
  // OR just make it faster/non-existent for internal clicks?

  // For now, let's keep the user's "Cool" animation on every load but utilize the behavior we built.
  const overlay = document.getElementById("loading-overlay");
  if (overlay) {
    // Create a promise that resolves when the window loads
    const loadPromise = new Promise((resolve) => {
      if (document.readyState === "complete") {
        resolve();
      } else {
        window.addEventListener("load", resolve);
      }
    });

    // Create a promise that resolves after the animation duration (1200ms)
    const animationPromise = new Promise((resolve) => {
      setTimeout(resolve, 1200); // Matches the 1.2s CSS animation
    });

    // Wait for both to complete
    Promise.all([loadPromise, animationPromise]).then(() => {
      // Add the class to trigger the fade-out transition
      overlay.classList.add("hidden");

      // Allow scrolling again
      document.body.style.overflow = "";

      // Remove the element from display after the transition (0.8s)
      setTimeout(() => {
        overlay.style.display = "none";
      }, 800);
    });
  }

  // Initialize Cart UI if on Cart Page
  if (window.location.pathname.endsWith("cart.html")) {
    renderCartPage();
  }

  // Update count in Nav (nav.js calls this too, but good to ensure)
  updateCartCount();
});

// --- Cart Logic ---

function getCart() {
  return JSON.parse(localStorage.getItem("exlipsCart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("exlipsCart", JSON.stringify(cart));
  updateCartCount();
}

function addToCart(product) {
  const cart = getCart();
  cart.push(product);
  saveCart(cart);

  // Visual feedback
  alert(`Added ${product.name} to cart!`);
}

function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  renderCartPage(); // Re-render if on cart page
}

function updateCartCount() {
  const cart = getCart();
  const countElement = document.getElementById("cart-count");
  if (countElement) {
    countElement.textContent = cart.length;
  }
}

function renderCartPage() {
  const cart = getCart();
  const container = document.getElementById("cart-items-container");
  const summary = document.getElementById("cart-summary");
  const totalElement = document.getElementById("cart-total");

  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = '<p class="empty-cart-msg">Your cart is empty.</p>';
    summary.style.display = "none";
    return;
  }

  let total = 0;
  container.innerHTML = ""; // Clear current

  cart.forEach((item, index) => {
    total += item.price;
    const itemHTML = `
            <div class="cart-item">
                <div class="item-info">
                    <h4>${item.name}</h4>
                    <span class="item-price">$${item.price.toFixed(2)}</span>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
            </div>
        `;
    container.insertAdjacentHTML("beforeend", itemHTML);
  });

  totalElement.textContent = total.toFixed(2);
  summary.style.display = "block";
}
