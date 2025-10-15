<template>
  <footer class="footer">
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
          <li><router-link to="/faq">Frequently Asked Questions</router-link></li>
          <li><router-link to="/support">Get Help</router-link></li>
        </ul>
      </div>

      <!-- Legal Links -->
      <div class="footer-section">
        <h3>Legal</h3>
        <ul>
          <li><router-link to="/privacy">Privacy Policy</router-link></li>
          <li><router-link to="/terms">Terms & Conditions</router-link></li>
          <li><router-link to="/cookies">Cookie Policy</router-link></li>
        </ul>
      </div>

      <!-- Newsletter Signup -->
      <div class="footer-section newsletter">
        <h3>Stay Updated</h3>
        <p>Join our newsletter for the latest on Bluetooth speakers, accessories, and exclusive deals.</p>
        <form @submit.prevent="handleSubscribe">
          <input
            v-model="email"
            type="email"
            placeholder="Your email address"
            required
          />
          <button type="submit">Subscribe</button>
        </form>
      </div>
    </div>

    <!-- Footer Bottom -->
    <div class="footer-bottom">
      <div class="social-media">
        <a href="https://facebook.com/yourstore" target="_blank" aria-label="Facebook">
          <i class="fab fa-facebook-f"></i>
        </a>
        <a href="https://twitter.com/yourstore" target="_blank" aria-label="Twitter">
          <i class="fab fa-twitter"></i>
        </a>
        <a href="https://instagram.com/yourstore" target="_blank" aria-label="Instagram">
          <i class="fab fa-instagram"></i>
        </a>
        <a href="https://youtube.com/yourstore" target="_blank" aria-label="YouTube">
          <i class="fab fa-youtube"></i>
        </a>
      </div>

      <div class="payment-icons">
        <p>Secure Payments:</p>
        <!-- <div class="icons">
          <img src="/assets/visa.svg" alt="Visa" />
          <img src="/assets/mastercard.svg" alt="Mastercard" />
          <img src="/assets/paypal.svg" alt="PayPal" />
          <img src="/assets/amex.svg" alt="American Express" />
        </div> -->
      </div>

      <div class="copyright">
        <p>&copy; 2024 SoundWave E-Commerce. All rights reserved. | Designed for audio enthusiasts.</p>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer',
  data() {
    return {
      email: ''
    };
  },
  methods: {
    handleSubscribe() {
      if (this.email) {
        // Integrate with your newsletter API here (e.g., Mailchimp, backend endpoint)
        console.log(`Newsletter subscription requested for: ${this.email}`);
        alert('Thank you for subscribing! Check your email for confirmation.'); // Placeholder
        this.email = '';
      }
    }
  }
};
</script>

<style scoped>
.footer {
  background-color: #0f0f0f;
  color: #ffffff;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  margin-top: 50px;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 30px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px 20px;
}

.footer-section h3 {
  margin-bottom: 20px;
  font-size: 16px;
  font-weight: bold;
  color: #ffffff;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.footer-section ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-section ul li {
  margin-bottom: 10px;
}

.footer-section ul li a {
  color: #b0b0b0;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.3s ease;
}

.footer-section ul li a:hover {
  color: #ffffff;
}

.newsletter p {
  color: #b0b0b0;
  font-size: 14px;
  margin-bottom: 15px;
  line-height: 1.4;
}

.newsletter form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.newsletter input {
  padding: 12px;
  border: 1px solid #333;
  border-radius: 5px;
  background-color: #1a1a1a;
  color: #ffffff;
  font-size: 14px;
}

.newsletter input::placeholder {
  color: #888;
}

.newsletter button {
  padding: 12px;
  background-color: #007acc;
  color: #ffffff;
  border: none;
  border-radius: 5px;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.newsletter button:hover {
  background-color: #005a9e;
}

.footer-bottom {
  border-top: 1px solid #333;
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  font-size: 14px;
}

.social-media {
  display: flex;
  gap: 15px;
}

.social-media a {
  color: #b0b0b0;
  font-size: 18px;
  transition: color 0.3s ease;
}

.social-media a:hover {
  color: #007acc;
}

.payment-icons {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
}

.payment-icons p {
  margin: 0;
  color: #b0b0b0;
  font-size: 12px;
}

.icons {
  display: flex;
  gap: 10px;
}

.icons img {
  height: 25px;
  width: auto;
  filter: brightness(1.2);
}

.copyright {
  text-align: center;
  color: #888;
  flex: 1;
  margin: 0;
}

@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: 1fr;
    gap: 25px;
    padding: 30px 15px 15px;
  }

  .footer-bottom {
    flex-direction: column;
    text-align: center;
    padding: 15px;
  }

  .newsletter form {
    flex-direction: row;
    flex-wrap: wrap;
  }

  .newsletter input {
    flex: 1;
    min-width: 200px;
  }

  .icons {
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .newsletter form {
    flex-direction: column;
  }

  .social-media {
    justify-content: center;
  }
}
</style>