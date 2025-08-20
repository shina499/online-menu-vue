<template>
  <div class="page-detail dark:text-white dark:bg-[#121212]">
    <!-- Loading State -->
    <div v-if="!post" class="text-center mt-10 text-gray-400">
      در حال بارگذاری...
    </div>

    <!-- Main Content -->
    <div v-else>
      <!-- Page Title -->
      <div
        class="sticky top-0 z-10 dark:bg-black bg-opacity-80 backdrop-blur-sm p-4"
      >
        <div class="flex justify-between items-center max-w-[500px] mx-auto">
          <button @click="history.back()" class="text-xl">
            <i class="fas fa-chevron-right"></i>
          </button>
          <h2 class="text-2xl font-bold">{{ post.title }}</h2>
          <button @click="toggleFavorite" class="text-xl">
            <i
              :class="isFav ? 'fas fa-heart text-red-500' : 'far fa-heart'"
            ></i>
          </button>
        </div>
      </div>

      <!-- Main Content -->
      <main class="flex-1 overflow-y-auto pb-20 max-w-[500px] mx-auto w-full">
        <!-- Product Image -->
        <div class="relative">
          <img
            :src="pb.getFileUrl(post, post.image)"
            :alt="post.title"
            class="w-full h-64 md:h-80 object-cover rounded-t-2xl"
          />
        </div>

        <!-- Product Info -->
        <div class="p-4">
          <div class="flex justify-between items-start">
            <h2 class="text-2xl font-bold">{{ post.title }}</h2>
            <span class="text-[#b87751] text-xl font-bold"
              >{{ post.price }} تومان</span
            >
          </div>

          <div class="flex items-center mt-2 space-x-2 space-x-reverse">
            <div class="flex text-yellow-400">
              <i class="fas fa-star"></i>
              <i class="fas fa-star"></i>
              <i class="fas fa-star"></i>
              <i class="fas fa-star"></i>
              <i class="fas fa-star-half-alt"></i>
            </div>
            <span class="text-gray-400">(۱۲۴ نظر)</span>
          </div>

          <p class="mt-4 text-gray-300">{{ post.descripton }}</p>

          <div class="mt-6">
            <h3 class="font-bold text-lg">ترکیبات</h3>
            <p class="text-gray-300 mt-1">۱۰۰٪ دانه قهوه عربیکا</p>
          </div>

          <div class="mt-6">
            <h3 class="font-bold text-lg">طعم غالب</h3>
            <div class="flex gap-2 ">
              <span class="px-3 py-1 border border-black dark:bg-gray-800 rounded-full text-sm">گل</span>
              <span class="px-3 py-1 border border-black dark:bg-gray-800 rounded-full text-sm"
                >مرکبات</span
              >
              <span class="px-3 py-1 border border-black dark:bg-gray-800 rounded-full text-sm"
                >بری</span
              >
              <span class="px-3 py-1 border border-black dark:bg-gray-800 rounded-full text-sm"
                >شبیه چای</span
              >
            </div>
          </div>

          <!-- Size Selection -->
          <div class="mt-8">
            <h3 class="font-bold text-lg mb-3">سایز</h3>
            <div class="flex space-x-3 ">
              <button
                v-for="size in sizes"
                :key="size"
                @click="selectedSize = size"
                :class="[
                  'flex-1 py-2 border rounded-lg',
                  selectedSize === size
                    ? 'border-[#b87751] bg-gray-300 dark:bg-gray-800'
                    : 'border-gray-600 dark:hover:bg-gray-800',
                ]"
              >
                {{ size }}
              </button>
            </div>
          </div>

          <!-- Quantity Selection -->
          <div class="mt-8 mb-14">
            <h3 class="font-bold text-lg mb-3">تعداد</h3>
            <div class="flex items-center space-x-4 ">
              <button
                class="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-800"
                @click="decreaseQuantity"
              >
                <i class="fas fa-minus"></i>
              </button>
              <span class="text-xl">{{ quantity }}</span>
              <button
                class="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-800"
                @click="increaseQuantity"
              >
                <i class="fas fa-plus"></i>
              </button>
            </div>
          </div>
        </div>
      </main>

    
     <!-- Add to Cart Button -->
<div class="fixed bottom-16 left-0 right-0 p-4 max-w-[500px] mx-auto">
  <button
    class="w-full bg-[#b87751] py-4 rounded-xl font-bold text-lg flex items-center justify-center space-x-2 space-x-reverse"
    @click="toggleFavorite"
  >
    <i :class="isFav ? 'fas fa-heart text-red-500' : 'far fa-heart'"></i>
    <span>
      {{ isFav ? "حذف از علاقه مندی‌ها" : "افزودن به علاقه مندی‌ها" }}
    </span>
  </button>
</div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import pb from "../lib/pb.js";
import { addFavorite, removeFavorite, isFavorite } from "../lib/favorite";

const route = useRoute();
const post = ref(null);
const isFav = ref(false);
const quantity = ref(1);
const sizes = ["کوچک", "متوسط", "بزرگ"];
const selectedSize = ref("بزرگ");

onMounted(async () => {
  try {
    if (!route.params.id) throw new Error("Post ID نامعتبر است");
    post.value = await pb.collection("posts").getOne(route.params.id);
    isFav.value = isFavorite(post.value.id);
    console.log("Post loaded:", post.value);
  } catch (err) {
    console.error("خطا در بارگذاری پست:", err);
  }
});

function toggleFavorite() {
  if (!post.value) return;
  if (isFav.value) {
    removeFavorite(post.value.id);
  } else {
    addFavorite(post.value.id);
  }
  isFav.value = !isFav.value;
}

function increaseQuantity() {
  quantity.value++;
}

function decreaseQuantity() {
  if (quantity.value > 1) quantity.value--;
}

</script>

<style scoped>
/* page-specific styles */
</style>
