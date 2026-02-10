document.addEventListener("DOMContentLoaded", () => {
  const footerHTML = `
    <footer class="site-footer">
        <div class="footer-content">
            <div class="footer-logo">EXLIPS</div>
            <div class="footer-links">
                <a href="store.html">Shop All</a>
                <a href="about.html">About Us</a>
                <a href="mailto:hello@exlips.com">Contact</a>
                <a href="https://instagram.com" target="_blank">Instagram</a>
                <a href="#">Terms & Conditions</a>
                <a href="#">Privacy Policy</a>
            </div>
            <div class="footer-copy">
                &copy; ${new Date().getFullYear()} Exlips Studio. All rights reserved.
            </div>
        </div>
    </footer>
    `;

  document.body.insertAdjacentHTML("beforeend", footerHTML);
});
