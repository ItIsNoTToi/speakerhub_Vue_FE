<template>
  <nav class="navbar">
    <div class="navbar-container">
      <!-- Logo -->
      <div class="logo">
        <router-link to="/" class="logo-link">
          <img :src="logo" alt="SpeakerHub Logo" class="logo-img" />
          <span class="logo-text">SpeakerHub</span>
        </router-link>
      </div>

      <!-- Desktop Navigation -->
      <ul class="nav-menu" :class="{ active: isMobileMenuOpen }">
        <li>
          <router-link to="/" class="nav-link" @click="closeMobileMenu">Trang chủ</router-link>
        </li>

        <li class="nav-item dropdown" @click="toggleDropdown">
          <div class="nav-link dropdown-toggle">
            Sản phẩm
            <i class="fas fa-chevron-down" :class="{ rotate: isDropdownOpen }"></i>
          </div>
          <ul class="dropdown-menu" :class="{ show: isDropdownOpen }">
            <li><router-link to="/speakers" class="dropdown-link" @click="closeMobileMenu">Loa Bluetooth</router-link></li>
            <li><router-link to="/headphones" class="dropdown-link" @click="closeMobileMenu">Tai nghe</router-link></li>
            <li><router-link to="/accessories" class="dropdown-link" @click="closeMobileMenu">Phụ kiện</router-link></li>
            <li><router-link to="/deals" class="dropdown-link" @click="closeMobileMenu">Khuyến mãi</router-link></li>
          </ul>
        </li>

        <li><router-link to="/about" class="nav-link" @click="closeMobileMenu">Về chúng tôi</router-link></li>
        <li><router-link to="/contact" class="nav-link" @click="closeMobileMenu">Liên hệ</router-link></li>
      </ul>

      <!-- Search Bar -->
      <div class="search-bar">
        <form @submit.prevent="handleSearch" class="search-form">
          <input v-model="searchQuery" type="text" placeholder="Tìm kiếm sản phẩm..." class="search-input" />
          <button type="submit" class="search-btn"><i class="fas fa-search"></i></button>
        </form>
      </div>

      <!-- Icons -->
      <div class="nav-icons">
        <router-link to="/wishlist" class="icon-link">
          <i class="far fa-heart"></i>
          <span class="icon-badge" v-if="wishlistCount > 0">{{ wishlistCount }}</span>
        </router-link>

        <router-link to="/cart" class="icon-link">
          <i class="fas fa-shopping-cart"></i>
          <span class="icon-badge" v-if="cartCount > 0">{{ cartCount }}</span>
        </router-link>

        <router-link v-if="!isUserLoggedIn" to="/login" class="icon-link">
          <i class="fas fa-user"></i>
        </router-link>

        <div v-else class="user-menu">
          <i class="fas fa-user-circle user-icon"></i>
          <div class="user-dropdown">
            <router-link to="/profile" class="dropdown-item">Tài khoản</router-link>
            <router-link to="/orders" class="dropdown-item">Đơn hàng</router-link>
            <a href="#" @click.prevent="logout" class="dropdown-item">Đăng xuất</a>
          </div>
        </div>
      </div>

      <!-- Mobile Toggle -->
      <div class="mobile-toggle" @click="toggleMobileMenu">
        <i class="fas fa-bars" :class="{ active: isMobileMenuOpen }"></i>
      </div>
    </div>
  </nav>
</template>

<script>
import logo from '@/assets/logo.png';

export default {
  name: 'Navbar',
  data() {
    return {
      isMobileMenuOpen: false,
      isDropdownOpen: false,
      searchQuery: '',
      cartCount: 2,
      wishlistCount: 1,
      isUserLoggedIn: true,
      logo,
    };
  },
  methods: {
    toggleMobileMenu() {
      this.isMobileMenuOpen = !this.isMobileMenuOpen;
      this.isDropdownOpen = false;
    },
    closeMobileMenu() {
      this.isMobileMenuOpen = false;
      this.isDropdownOpen = false;
    },
    toggleDropdown() {
      this.isDropdownOpen = !this.isDropdownOpen;
    },
    handleSearch() {
      if (this.searchQuery.trim()) {
        this.$router.push({ path: '/search', query: { q: this.searchQuery } });
        this.searchQuery = '';
      }
    },
    logout() {
      this.isUserLoggedIn = false;
      this.$router.push('/login');
    },
  },
};
</script>

<style scoped>
/* 🌌 Navbar Background */
.navbar {
  background: linear-gradient(135deg, #0b0b2d, #150f43, #2b1d61);
  color: #fff;
  top: 0;
  box-shadow: 0 0 20px rgba(90, 60, 200, 0.4);
  position: relative;
  z-index: 9999; /* đảm bảo navbar luôn nằm trên cùng */
  overflow: visible !important;
}

/* ✨ Glow Overlay */
.navbar::before {
  content: "";
  position: absolute;
  width: 200%;
  height: 200%;
  top: -50%;
  left: -50%;
  background: radial-gradient(circle at 30% 30%, rgba(255,255,255,0.08) 0%, transparent 60%),
              radial-gradient(circle at 70% 70%, rgba(255,255,255,0.05) 0%, transparent 60%);
  background-size: 300px 300px;
  animation: twinkle 15s infinite linear;
  z-index: 0;
  pointer-events: none;
}

@keyframes twinkle {
  0% {transform: translate(0,0);}
  50% {transform: translate(10px,10px);}
  100% {transform: translate(0,0);}
}

/* 🪐 Layout */
.navbar-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 70px;
  padding: 0 20px;
  position: relative;
  z-index: 2;
}

/* Logo */
.logo-link {
  display: flex;
  align-items: center;
  text-decoration: none;
  color: #fff;
  font-size: 24px;
  font-weight: 700;
  letter-spacing: 1px;
  text-shadow: 0 0 10px #b094ff;
}

.logo-img {
  height: 40px;
  margin-right: 10px;
}

/* 🌠 Nav Links */
.nav-menu {
  display: flex;
  gap: 25px;
  list-style: none;
}

.nav-link {
  color: #d0caff;
  text-decoration: none;
  font-size: 16px;
  font-weight: 500;
  transition: color 0.3s, text-shadow 0.3s;
}

.nav-link:hover {
  color: #fff;
  text-shadow: 0 0 10px #a78bfa;
}

/* 🌌 Dropdown */
.dropdown {
  position: relative;
  cursor: pointer;
  z-index: 9999;
}

.dropdown-menu {
  position: absolute;
  background: rgba(25, 20, 60, 0.97);
  border-radius: 10px;
  margin-top: 12px;
  min-width: 200px;
  box-shadow: 0 0 20px rgba(120, 100, 255, 0.25);
  opacity: 0;
  visibility: hidden;
  transform: translateY(-10px);
  transition: all 0.3s ease;
  backdrop-filter: blur(8px);
  border: 1px solid rgba(100, 80, 255, 0.2);
  z-index: 5000 !important;
  list-style: none;
  justify-content: center;
}

.dropdown-menu.show {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
  box-shadow: 0 0 25px rgba(100, 80, 255, 0.5);
}

.dropdown-link {
  color: #cfcfff;
  display: block;
  padding: 12px 18px;
  text-decoration: none;
  transition: all 0.3s;
  border-radius: 6px;
  text-align: center;
  justify-content: center;
}

.dropdown-link:hover {
  background-color: rgba(100, 80, 255, 0.25);
  color: #fff;
  text-shadow: 0 0 6px #b3a4ff;
}

/* 🔍 Search Bar */
.search-bar {
  flex: 1;
  max-width: 350px;
  margin: 0 20px;
  position: relative;
}

.search-input {
  width: 100%;
  border-radius: 25px;
  border: none;
  background-color: rgba(30, 25, 70, 0.7);
  color: #fff;
  padding: 8px 15px;
  font-size: 14px;
  outline: none;
  box-shadow: inset 0 0 5px rgba(100, 80, 255, 0.3);
}

.search-input::placeholder {
  color: #a0a0ff;
}

.search-btn {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #a78bfa;
  font-size: 16px;
  cursor: pointer;
}

/* 🌟 Icons */
.nav-icons {
  display: flex;
  align-items: center;
  gap: 15px;
}

.icon-link {
  color: #d0caff;
  font-size: 18px;
  position: relative;
  transition: color 0.3s, text-shadow 0.3s;
}

.icon-link:hover {
  color: #fff;
  text-shadow: 0 0 10px #a78bfa;
}

.icon-badge {
  position: absolute;
  top: -6px;
  right: -8px;
  background: #ff4081;
  color: #fff;
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 10px;
}

/* 👤 User Menu */
.user-menu {
  position: relative;
}

.user-dropdown {
  position: absolute;
  top: 110%;
  right: 0;
  background: rgba(20, 20, 50, 0.95);
  border-radius: 6px;
  opacity: 0;
  visibility: hidden;
  transition: 0.3s;
  box-shadow: 0 0 15px rgba(120, 100, 255, 0.3);
}

.user-menu:hover .user-dropdown {
  opacity: 1;
  visibility: visible;
}

.dropdown-item {
  display: block;
  color: #d0caff;
  padding: 10px 20px;
  text-decoration: none;
  transition: 0.3s;
}

.dropdown-item:hover {
  background-color: rgba(100, 80, 255, 0.2);
  color: #fff;
}

/* 📱 Responsive Mobile */
.mobile-toggle {
  display: none;
  font-size: 24px;
  color: #fff;
  cursor: pointer;
  z-index: 10;
}
@media (max-width: 768px) {
  .mobile-toggle { display: block; }
  .search-bar { display: none; }

  .nav-menu {
    position: fixed;
    top: 70px;
    left: 0;
    width: 100%;
    flex-direction: column;
    background: rgba(15, 10, 40, 0.97);
    padding: 20px;
    transform: translateY(-100%);
    transition: transform 0.4s ease;
  }
  .nav-menu.active {
    transform: translateY(0);
  }
}

/* 🎬 Slide Animation */
.slide-enter-active, .slide-leave-active {
  transition: transform 0.4s ease, opacity 0.4s ease;
}
.slide-enter-from, .slide-leave-to {
  transform: translateY(-100%);
  opacity: 0;
} 
</style>
