<template>
  <footer class="footer">
    <div class="stars"></div>
    <div class="footer-overlay">
      <div class="footer-content">
        <!-- Company Information -->
        <div class="footer-section">
          <h3>Company</h3>
          <ul>
            <li><router-link to="/">Home</router-link></li>
            <li><router-link to="/about">About Us</router-link></li>
            <li><router-link to="/contact">Contact Us</router-link></li>
            <li><router-link to="/careers">Careers</router-link></li>
          </ul>
        </div>

        <!-- Product Categories -->
        <div class="footer-section">
          <h3>Products</h3>
          <ul>
            <li><router-link to="/speakers">Bluetooth Speakers</router-link></li>
            <li><router-link to="/accessories">Accessories</router-link></li>
            <li><router-link to="/headphones">Headphones</router-link></li>
            <li><router-link to="/deals">Special Offers</router-link></li>
          </ul>
        </div>

        <!-- Customer Support -->
        <div class="footer-section">
          <h3>Support</h3>
          <ul>
            <li><router-link to="/shipping">Shipping Info</router-link></li>
            <li><router-link to="/returns">Returns & Exchanges</router-link></li>
            <li><router-link to="/faq">FAQ</router-link></li>
            <li><router-link to="/support">Get Help</router-link></li>
          </ul>
        </div>

        <!-- Newsletter Signup -->
        <div class="footer-section newsletter">
          <h3>Stay Updated</h3>
          <p>Join our galaxy of sound — get updates, deals, and cosmic audio tips.</p>
          <form @submit.prevent="handleSubscribe">
            <input
              v-model="email"
              type="email"
              placeholder="Enter your email"
              required
            />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>

      <!-- Footer Bottom -->
      <div class="footer-bottom">
        <div class="social-media">
          <a href="https://facebook.com" target="_blank"><i class="fab fa-facebook-f"></i></a>
          <a href="https://twitter.com" target="_blank"><i class="fab fa-twitter"></i></a>
          <a href="https://instagram.com" target="_blank"><i class="fab fa-instagram"></i></a>
          <a href="https://youtube.com" target="_blank"><i class="fab fa-youtube"></i></a>
        </div>

        <div class="copyright">
          <p>&copy; 2025 <strong>SpeakerHub</strong>. Designed in the Galaxy of Sound 🔊✨</p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: "Footer",
  data() {
    return { email: "" };
  },
  methods: {
    handleSubscribe() {
      if (this.email.trim()) {
        alert(`Thanks for joining the SpeakerHub galaxy, ${this.email}!`);
        this.email = "";
      }
    },
  },
};
</script>

<style scoped>
.footer {
  position: relative;
  overflow: hidden;
  color: #ffffff;
  font-family: "Poppins", sans-serif;
}

/* 🌌 Nền vũ trụ */
.footer-overlay {
  background: linear-gradient(180deg, rgba(5, 0, 20, 0.95) 0%, rgba(10, 0, 30, 1) 100%);
  backdrop-filter: blur(10px);
  position: relative;
  z-index: 2;
}

.stars {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: url('https://www.transparenttextures.com/patterns/stardust.png');
  opacity: 0.2;
  animation: starsMove 60s linear infinite;
  z-index: 1;
}

@keyframes starsMove {
  from { background-position: 0 0; }
  to { background-position: 1000px 1000px; }
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 30px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 60px 20px 30px;
}

.footer-section h3 {
  margin-bottom: 20px;
  font-size: 16px;
  font-weight: 600;
  color: #e5e5ff;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  text-shadow: 0 0 10px #7a5eff;
}

.footer-section ul {
  list-style: none;
  padding: 0;
}

.footer-section ul li {
  margin-bottom: 10px;
}

.footer-section ul li a {
  color: #b0b0ff;
  text-decoration: none;
  font-size: 14px;
  transition: all 0.3s ease;
}

.footer-section ul li a:hover {
  color: #fff;
  text-shadow: 0 0 8px #8a6eff;
}

/* Newsletter */
.newsletter p {
  color: #b0b0ff;
  font-size: 14px;
  margin-bottom: 15px;
}

.newsletter form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.newsletter input {
  padding: 12px;
  border: 1px solid rgba(150, 100, 255, 0.5);
  border-radius: 8px;
  background: rgba(20, 0, 40, 0.8);
  color: #fff;
  font-size: 14px;
  transition: box-shadow 0.3s ease;
}

.newsletter input:focus {
  outline: none;
  box-shadow: 0 0 10px #8a6eff;
}

.newsletter button {
  padding: 12px;
  background: linear-gradient(90deg, #5e3aff, #a75eff);
  border: none;
  border-radius: 8px;
  color: #fff;
  cursor: pointer;
  font-weight: 600;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.newsletter button:hover {
  transform: scale(1.05);
  box-shadow: 0 0 15px #8a6eff;
}

/* Footer bottom */
.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding: 20px;
  text-align: center;
  position: relative;
  z-index: 3;
}

.social-media {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 10px;
}

.social-media a {
  color: #a8a8ff;
  font-size: 20px;
  transition: all 0.3s ease;
}

.social-media a:hover {
  color: #ffffff;
  text-shadow: 0 0 12px #8a6eff;
}

.copyright p {
  color: #b0b0ff;
  font-size: 13px;
}

/* Responsive */
@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .newsletter form {
    flex-direction: column;
  }
}
</style>
