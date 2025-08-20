<template>
<div class="page-index bg-white dark:bg-[#121212]">
    <!-- Main Content -->
    <main class="flex-1 max-w-6xl mx-auto w-full dark:bg-[#121212] px-4 py-6">
        <!-- Hero Section -->
        <section class="mb-8">
            <h1 class="text-5xl font-bold mb-4 text-black dark:text-white">بهترین قهوه را پیدا کنید</h1>
            <p class="dark:text-gray-300 text-gray-500 mb-6">انواع قهوه‌های ویژه از بهترین باریستاهای جهان را کشف کنید</p>
            <!-- Search Bar -->
            <div class="relative max-w-md mb-8" id="search">
                <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <i class="fas fa-search text-gray-400 dark:text-gray-300"></i>
                </div>
                <input v-model="searchQuery" type="text"
                    class="search-input w-full bg-gray-200 dark:bg-gray-800 text-black dark:text-white rounded-lg py-3 pr-10 pl-4 transition-colors duration-200"
                    placeholder="قهوه مورد نظر خود را پیدا کنید...">
            </div>
        </section>

        <!-- Categories -->
        <section class="mb-10">
            <div class="flex space-x-4  overflow-x-auto pb-2 scrollbar-hide">
                <button
                  v-for="cat in categories"
                  :key="cat.id"
                  @click="selectedCategory = cat.id"
                  class="category-item px-6 py-2 rounded-full bg-gray-300 dark:bg-gray-800 text-black dark:text-white transition-all duration-300 hover:bg-[#b87751] hover:text-white whitespace-nowrap"
                  :class="{ 'bg-[#b87751] text-white': selectedCategory === cat.id }"
                >
                  {{ cat.name }}
                </button>
            </div>
        </section>

        <!-- Recommended Products -->
        <section class="mb-12">
            <h2 class="text-2xl font-bold mb-6 text-black dark:text-white">پیشنهادی‌ها</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <router-link
                  v-for="post in filteredPosts"
                  :key="post.id"
                  :to="`/detail/${post.id}`"
                  class="no-underline"
                >
                    <div class="dark:coffee-gradient shadow-lg rounded-xl p-4 flex flex-col md:flex-row gap-4 bg-white dark:bg-[#1a1a1a]">
                        <div class="w-full md:w-32 h-32 rounded-lg overflow-hidden">
                            <img :src="post.image ? pb.files.getUrl(post, post.image) : 'https://via.placeholder.com/150'"
                              :alt="post.title"
                              class="w-full h-full object-cover">
                        </div>
                        <div class="flex-1">
                            <h3 class="text-xl font-semibold text-black dark:text-white">{{ post.title }}</h3>
                            <p class="text-gray-500 dark:text-gray-300 text-sm mb-2">{{ post.descripton }}</p>
                            <div class="flex justify-between items-center mt-2">
                                <span class="text-[#b87751] font-bold">{{ post.price }} تومان</span>
                                <button 
  @click.prevent="toggleFavorite(post.id)"
  class="add-btn w-8 h-8 rounded-full bg-[#b87751] flex items-center justify-center text-white transition-all duration-200"
>
  <i :class="['fas', isFavorite(post.id) ? 'fa-heart' : 'fa-plus']"></i>
</button>
                            </div>
                        </div>
                    </div>
                </router-link>
            </div>
        </section>

        <!-- Special Items -->
        <section class="mb-8">
            <h2 class="text-2xl font-bold mb-6 text-black dark:text-white">ویژه امروز</h2>
            <!-- Special Item 1 -->
            <div class="dark:coffee-gradient bg-[#b8775176] dark:bg-[#1a1a1a] rounded-xl p-4 mb-6">
                <div class="flex flex-col md:flex-row gap-6">
                    <div class="w-full md:w-1/3 h-48 rounded-lg overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1534778101976-62847782c213?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" alt="قهوه ویژه" class="w-full h-full object-cover">
                    </div>
                    <div class="flex-1">
                        <h3 class="text-xl font-semibold text-black dark:text-white mb-2">اتیوپی یرگاچف</h3>
                        <p class="text-stone-700 dark:text-gray-300 mb-4">قهوه تک‌خاستگاه با عطر گل و مرکبات. نسخه محدود از ارتفاعات اتیوپی.</p>
                        <div class="flex justify-between items-center">
                            <span class="text-[#b87751] font-bold">۶.۸۰ $</span>
                            <button class="px-4 py-2 rounded-lg bg-[#b87751] text-white transition-all duration-200 hover:bg-opacity-90">
                                سفارش دهید
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <!-- Special Item 2 -->
            <div class="dark:coffee-gradient bg-[#b8775176] dark:bg-[#1a1a1a] rounded-xl p-4">
                <div class="flex flex-col md:flex-row gap-6">
                    <div class="w-full md:w-1/3 h-48 rounded-lg overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1511920170033-f8396924c348?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" alt="قهوه ویژه" class="w-full h-full object-cover">
                    </div>
                    <div class="flex-1">
                        <h3 class="text-xl font-semibold text-black dark:text-white mb-2">کولد برو دیلایت</h3>
                        <p class="text-stone-700 dark:text-gray-300 mb-4">قهوه سرد ۲۴ ساعته با طعم شکلات و کارامل. مناسب روزهای گرم تابستان.</p>
                        <div class="flex justify-between items-center">
                            <span class="text-[#b87751] font-bold">۵.۵۰ $</span>
                            <button class="px-4 py-2 rounded-lg bg-[#b87751] text-white transition-all duration-200 hover:bg-opacity-90">
                                سفارش دهید
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </main>
</div>
</template>


<script setup>
import { ref, computed, onMounted } from 'vue'
import pb from '../lib/pb.js'
import { addFavorite, removeFavorite, isFavorite as isFavStored, getFavorites } from '../lib/favorite'

const categories = ref([])
const posts = ref([])
const favorites = ref(getFavorites())
const selectedCategory = ref(null)
const searchQuery = ref('')

onMounted(async () => {
  categories.value = await pb.collection('categories').getFullList({ sort: 'name' })
  posts.value = await pb.collection('posts').getFullList({ expand: 'category', sort: '-created' })
})

const filteredPosts = computed(() => {
  const term = (searchQuery.value || '').trim().toLowerCase()
  return posts.value.filter(p => {
    const okCat = !selectedCategory.value || p.category_id === selectedCategory.value
    const hay = `${p.title || ''} ${(p.descripton || p.description || '')}`.toLowerCase()
    return okCat && (!term || hay.includes(term))
  })
})

// wrapper تا نام isFavorite در template همون بماند و تکراری هم نشود
function isFavorite(id) {
  return isFavStored(id)
}

function toggleFavorite(id) {
  if (isFavStored(id)) {
    removeFavorite(id)
    favorites.value = favorites.value.filter(x => x !== id)
  } else {
    addFavorite(id)
    favorites.value = [...new Set([...favorites.value, id])]
  }
}
</script>