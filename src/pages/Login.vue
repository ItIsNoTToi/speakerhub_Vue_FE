<template>
  <div class="galaxy-bg min-h-screen flex items-center justify-center relative overflow-hidden">
    <!-- 🌠 Hiệu ứng tinh vân -->
    <div class="absolute inset-0 z-0">
      <div class="starfield"></div>
      <div class="nebula"></div>
    </div>

    <!-- 🌟 Form đăng nhập -->
    <div
      class="relative z-10 bg-black/40 backdrop-blur-xl border border-white/10 p-8 rounded-2xl w-full max-w-md shadow-[0_0_40px_#6b21a899]"
    >
      <h1
        class="text-4xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-300 mb-10 drop-shadow-[0_0_20px_#6366f1]"
      >
        🚀 SpeakerHub Galaxy
      </h1>

      <form @submit.prevent="handleLogin" class="space-y-7">
        <!-- Email -->
        <div>
          <label class="block text-gray-300 mb-2 text-sm tracking-wide">Email</label>
          <div class="input-group">
            <i class="fa-solid fa-envelope"></i>
            <input
              v-model="email"
              type="email"
              required
              class="input-field"
              placeholder="you@example.com"
            />
          </div>
        </div>

        <!-- Password -->
        <div>
          <label class="block text-gray-300 mb-2 text-sm tracking-wide">Mật khẩu</label>
          <div class="input-group">
            <i class="fa-solid fa-lock"></i>
            <input
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              required
              class="input-field"
              placeholder="••••••••"
            />
            <button type="button" @click="togglePassword" class="eye-btn">
              <i :class="showPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'"></i>
            </button>
          </div>
        </div>

        <!-- Login Button -->
        <button type="submit" class="login-btn">
          Đăng nhập
        </button>
      </form>

      <p class="text-gray-400 text-sm text-center mt-8">
        Chưa có tài khoản?
        <router-link to="/register" class="text-cyan-300 hover:underline"
          >Đăng ký ngay</router-link
        >
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const email = ref('')
const password = ref('')
const showPassword = ref(false)

const togglePassword = () => (showPassword.value = !showPassword.value)
const handleLogin = () => {
  console.log('Email:', email.value, 'Password:', password.value)
}
</script>

<style scoped>
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css');

/* 🌌 Nền Galaxy */
.galaxy-bg {
  background: radial-gradient(circle at top, #0b0b2d, #0a0828, #05031a);
  color: #fff;
}

/* ✨ Starfield animation */
.starfield::before,
.starfield::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 200%;
  height: 200%;
  background-image: radial-gradient(white 1px, transparent 1px);
  background-size: 2px 2px;
  animation: starsMove 80s linear infinite;
  opacity: 0.2;
}
.starfield::after {
  animation-direction: reverse;
  opacity: 0.1;
}
@keyframes starsMove {
  from {
    transform: translate(0, 0);
  }
  to {
    transform: translate(-500px, -500px);
  }
}

/* ☁️ Hiệu ứng tinh vân */
.nebula {
  position: absolute;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle at 30% 30%, rgba(123, 97, 255, 0.15), transparent 60%),
    radial-gradient(circle at 70% 60%, rgba(0, 200, 255, 0.1), transparent 70%);
  animation: nebulaMove 40s ease-in-out infinite;
  filter: blur(100px);
}
@keyframes nebulaMove {
  0%,
  100% {
    transform: translate(0, 0) scale(1);
  }
  50% {
    transform: translate(-100px, 80px) scale(1.1);
  }
}

/* 🌈 Input Group */
.input-group {
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(150, 120, 255, 0.2);
  border-radius: 12px;
  padding: 10px 14px;
  transition: all 0.3s ease;
  box-shadow: inset 0 0 6px rgba(100, 80, 255, 0.2);
}

.input-group:hover {
  border-color: rgba(150, 120, 255, 0.4);
  box-shadow: 0 0 12px rgba(120, 90, 255, 0.3);
}

.input-group i {
  color: #a5b4fc;
  font-size: 16px;
  margin-right: 8px;
}

.input-field {
  width: 100%;
  padding: 8px 4px;
  background: transparent;
  border: none;
  outline: none;
  color: #fff;
  font-size: 15px;
  letter-spacing: 0.3px;
}

.eye-btn {
  background: transparent;
  border: none;
  color: #a5b4fc;
  cursor: pointer;
  transition: 0.3s;
}

.eye-btn:hover {
  color: #c4b5fd;
}

/* 🔘 Login Button */
.login-btn {
  width: 100%;
  padding: 12px;
  background: linear-gradient(90deg, #6366f1, #8b5cf6, #06b6d4);
  background-size: 200%;
  color: #fff;
  font-weight: 700;
  border: none;
  border-radius: 10px;
  box-shadow: 0 0 25px rgba(100, 80, 255, 0.4);
  transition: all 0.3s ease;
}

.login-btn:hover {
  background-position: right;
  box-shadow: 0 0 35px rgba(100, 80, 255, 0.6);
}

/* 📱 Responsive */
@media (max-width: 480px) {
  .galaxy-bg {
    padding: 20px;
  }
  .input-group {
    padding: 8px 12px;
  }
}
</style>
