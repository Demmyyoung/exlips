document.addEventListener("DOMContentLoaded", () => {
  const navHTML = `
    <nav class="main-nav">
        <a href="index.html" class="nav-logo">EXLIPS</a>
        <button class="hamburger" aria-label="Toggle Navigation">
            <span></span>
            <span></span>
            <span></span>
        </button>
        <ul class="nav-links">
            <li><a href="index.html">Home</a></li>
            <li><a href="store.html">Store</a></li>
            <li><a href="about.html">About</a></li>
            <li><a href="cart.html" class="cart-link">Cart (<span id="cart-count">0</span>)</a></li>
        </ul>
    </nav>
    `;

  document.body.insertAdjacentHTML("afterbegin", navHTML);

  // Hamburger Logic
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  if (hamburger) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("open");
      hamburger.classList.toggle("open");
    });
  }

  // Highlight active link
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  const links = document.querySelectorAll(".nav-links a");

  links.forEach((link) => {
    if (link.getAttribute("href") === currentPath) {
      link.classList.add("active");
    }
  });

  // Initial Cart Count Update (will be handled by script.js but good to have a placeholder check)
  updateCartCountDisplay();
});

function updateCartCountDisplay() {
  const cart = JSON.parse(localStorage.getItem("exlipsCart")) || [];
  const countElement = document.getElementById("cart-count");
  if (countElement) {
    countElement.textContent = cart.length;
  }
}
