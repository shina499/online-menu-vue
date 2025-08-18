<template>
<div class="page-detail dark:text-white dark:bg-[#121212]">
<!-- Page Title -->
    <div class="sticky top-0 z-10 dark:bg-black bg-opacity-80 backdrop-blur-sm p-4">
        <div class="flex justify-between items-center max-w-[500px] mx-auto">
            <button onclick="history.back()" class="text-xl">
                <i class="fas fa-chevron-right"></i>
            </button>
            <h1 class="text-xl font-bold">جزئیات قهوه</h1>
            <div></div> <!-- Empty div for spacing -->
        </div>
    </div>

    <!-- Main Content -->
    <main class="flex-1 overflow-y-auto pb-20 max-w-[500px] mx-auto w-full">
        <!-- Product Image -->
        <div class="relative">
            <img src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1000&q=80" 
                 alt="قهوه پریمیوم" 
                 class="w-full h-64 md:h-80 object-cover rounded-t-2xl">
        </div>

        <!-- Product Info -->
        <div class="p-4">
            <div class="flex justify-between items-start">
                <h2 class="text-2xl font-bold">اتیوپی یرگاچف</h2>
                <span class="text-[#b87751] text-xl font-bold">۳۴۰۰۰ تومان</span>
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

            <p class="mt-4 text-gray-300">
                قهوه تک‌خاستگاه لوکس از اتیوپی با عطر گل، اسیدیته مرکبات و بدنه‌ای شبیه چای.
                این قهوه در ارتفاع بالا رشد کرده و شیرینی طبیعی و طعم‌های پیچیده منطقه یرگاچف را به ارمغان می‌آورد.
            </p>

            <div class="mt-6">
                <h3 class="font-bold text-lg">ترکیبات</h3>
                <p class="text-gray-300 mt-1">۱۰۰٪ دانه قهوه عربیکا</p>
            </div>

            <div class="mt-6">
                <h3 class="font-bold text-lg">طعم غالب</h3>
                <div class="flex flex-wrap gap-2 mt-2">
                    <span class="px-3 py-1 bg-gray-800 rounded-full text-sm">گل</span>
                    <span class="px-3 py-1 bg-gray-800 rounded-full text-sm">مرکبات</span>
                    <span class="px-3 py-1 bg-gray-800 rounded-full text-sm">بری</span>
                    <span class="px-3 py-1 bg-gray-800 rounded-full text-sm">شبیه چای</span>
                </div>
            </div>

            <!-- Size Selection -->
            <div class="mt-8">
                <h3 class="font-bold text-lg mb-3">سایز</h3>
                <div class="flex space-x-3 space-x-reverse">
                    <button class="flex-1 py-2 border border-gray-600 rounded-lg hover:bg-gray-800">کوچک</button>
                    <button class="flex-1 py-2 border border-gray-600 rounded-lg hover:bg-gray-800">متوسط</button>
                    <button class="flex-1 py-2 border border-[#b87751] bg-gray-800 rounded-lg">بزرگ</button>
                </div>
            </div>

            <!-- Quantity Selection -->
            <div class="mt-8 mb-14">
                <h3 class="font-bold text-lg mb-3">تعداد</h3>
                <div class="flex items-center space-x-4 space-x-reverse">
                    <button class="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:bg-gray-800">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="text-xl">۱</span>
                    <button class="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:bg-gray-800">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    </main>

    <!-- Add to Cart Button -->
    <div class="fixed bottom-16 left-0 right-0 p-4 max-w-[500px] mx-auto">
        <button id="addToCart" class="w-full bg-[#b87751] py-4 rounded-xl font-bold text-lg flex items-center justify-center space-x-2 space-x-reverse">
            <i class="fas fa-shopping-cart"></i>
            <span>افزودن به سبد خرید</span>
        </button>
    </div>

</div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import pb from '@/lib/pb.js';
import { addFavorite, removeFavorite, isFavorite } from '@/lib/favorite';

const route = useRoute();
const post = ref(null);
const isFav = ref(false);

onMounted(async () => {
  post.value = await pb.collection('posts').getOne(route.params.id);
  isFav.value = isFavorite(post.value.id);
});

function toggleFavorite() {
  if (isFav.value) {
    removeFavorite(post.value.id);
  } else {
    addFavorite(post.value.id);
  }
  isFav.value = !isFav.value;
}
</script>


<style scoped>
/* You can add page-specific styles here */
</style>
