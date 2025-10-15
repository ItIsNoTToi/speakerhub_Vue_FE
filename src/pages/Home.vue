<template>
  <main class="min-h-screen bg-gradient-to-b from-[#0b0d10] via-[#10121a] to-[#0b0d10] text-white overflow-hidden">
    <!-- 🌌 HERO SECTION -->
    <section class="relative flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-24">
      <!-- overlay sáng nhẹ cho hero -->
      <div class="absolute inset-0 bg-gradient-to-b from-[#000000aa] via-[#0b0d10cc] to-transparent pointer-events-none z-0"></div>

      <div class="z-10 max-w-xl text-center md:text-left">
        <h1 class="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight text-gradient text-glow">
          Experience the <span class="text-[#00bfff]">Future of Sound</span>
        </h1>
        <p class="text-gray-300 mt-6 text-lg leading-relaxed text-gradient">
          Discover next-generation Bluetooth speakers and accessories that redefine your music experience.
        </p>
        <router-link
          to="/shop"
          style="padding: 10px; border-radius: 4px;"
          class="inline-block mt-8 bg-[#00bfff] hover:bg-[#007acc] text-black font-semibold py-3 px-6 rounded-lg shadow-[0_0_15px_#00bfffaa] transition-all text-gradient"
        >
          Shop Now
        </router-link>
      </div>

      <!-- 3D floating speaker -->
      <div class="relative mt-12 md:mt-0 flex justify-center w-full md:w-auto">
        <img
          :src="speaker_3d"
          alt="Galaxy Speaker"
          style="padding: 10px; border-radius: 30px;"
          class="w-64 sm:w-72 md:w-[420px] animate-float z-10 rounded-3xl"
        />
        <div class="absolute inset-0 blur-3xl bg-[#007acc44] rounded-full scale-125"></div>
      </div>

      <!-- Galaxy particles background -->
      <div class="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div class="galaxy"></div>
      </div>
    </section>

    <!-- 🔊 FEATURED PRODUCTS -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-20">
      <h2 class="text-3xl font-bold mb-10 text-center text-glow">Featured Products</h2>

      <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <div
          v-for="(product, index) in featuredProducts"
          :key="index"
          class="bg-[#101218] border border-[#1f2230] rounded-2xl p-5 text-center transition-all hover:-translate-y-2 hover:shadow-[0_0_25px_#007acc55]"
        >
          <img :src="product.image" :alt="product.name" class="w-full h-48 object-contain mb-5 text-gradient" />
          <h3 class="text-lg font-semibold mb-2 text-[#e6f4ff] text-gradient">{{ product.name }}</h3>
          <p class="text-[#00bfff] font-bold mb-4 text-gradient">{{ product.price }}</p>
          <button
            class="bg-[#007acc] hover:bg-[#005a9e] px-5 py-2 rounded-lg text-sm transition-all"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </section>

    <!-- 🪐 CATEGORY GRID -->
    <section class="bg-[#0f1116] py-20">
      <h2 class="text-3xl font-bold text-center mb-10 text-glow">Explore Categories</h2>
      <div class="max-w-6xl mx-auto grid gap-8 sm:grid-cols-2 md:grid-cols-4 px-6">
        <div
          v-for="cat in categories"
          :key="cat.name"
          class="border border-[#1f2230] rounded-xl py-10 text-center bg-[#141821] hover:shadow-[0_0_20px_#007acc55] transition-all"
        >
          <img :src="cat.icon" :alt="cat.name" class="w-12 mx-auto mb-4 text-gradient" />
          <h3 class="font-semibold text-lg text-[#e6f4ff] text-gradient">{{ cat.name }}</h3>
        </div>
      </div>
    </section>

    <!-- 🌠 PROMO BANNER -->
    <section
        style="padding-bottom: 5px;" 
        class="text-center py-20 bg-gradient-to-r from-[#1a0033] via-[#001a33] to-[#000b1a] relative overflow-hidden"
    >
      <h2 class="text-4xl font-bold mb-4 text-gradient text-glow">Galaxy Sound Sale ⚡</h2>
      <p class="text-gray-300 mb-8 text-lg text-gradient">
        Up to <span class="text-[#00bfff] font-bold text-gradient">30% OFF</span> on selected speakers.
      </p>
      <router-link
        to="/deals"
        style="padding: 5px; border-radius:  4px;"
        class="bg-[#00bfff] hover:bg-[#007acc] text-black font-semibold py-3 px-8 rounded-xl shadow-[0_0_15px_#00bfffaa] transition-all text-gradient"
      >
        Shop Deals
      </router-link>
    </section>
  </main>
</template>

<script setup>
import { ref } from 'vue';
import speaker_3d from '@/assets/3d-speaker.png';

const featuredProducts = ref([
  { name: 'GalaxySound X1', price: '$129', image: '/assets/speaker1.png' || '' },
  { name: 'WaveBeat Pro', price: '$99', image: '/assets/speaker2.png' || '' },
  { name: 'AirBass Mini', price: '$59', image: '/assets/speaker3.png' || '' },
  { name: 'PulseGo Max', price: '$149', image: '/assets/speaker4.png' || '' },
]);

const categories = ref([
  { name: 'Speakers', icon: '/assets/icons/speaker.svg' || '' },
  { name: 'Headphones', icon: '/assets/icons/headphone.svg' || '' },
  { name: 'Accessories', icon: '/assets/icons/plug.svg' || '' },
  { name: 'Deals', icon: '/assets/icons/discount.svg' || '' },
]);
</script>

<style scoped>
@keyframes float {
  0%, 100% { transform: translateY(0) rotateY(15deg); }
  50% { transform: translateY(-10px) rotateY(15deg); }
}
.animate-float {
  animation: float 3s ease-in-out infinite;
}

/* ✨ Text glow effect */
.text-glow {
  text-shadow: 0 0 8px #00bfff, 0 0 15px #007acc;
}

/* 🌈 Gradient text for futuristic look */
.text-gradient {
  background: linear-gradient(to right, #00bfff, #8a2be2, #007acc);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* 🌌 Galaxy particle background */
.galaxy {
  background: radial-gradient(circle at 20% 30%, #007acc33 0%, transparent 70%),
              radial-gradient(circle at 70% 80%, #6a0dad44 0%, transparent 80%),
              radial-gradient(circle at 50% 50%, #00bfff22 0%, transparent 70%);
  width: 100%;
  height: 100%;
  background-size: cover;
  animation: galaxyMove 20s infinite alternate ease-in-out;
}
@keyframes galaxyMove {
  from { transform: translateX(0); }
  to { transform: translateX(-50px); }
}

@media (max-width: 768px) {
    
}
</style>
