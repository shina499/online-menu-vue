<template>
  <div class="page-favorite bg-white text-black dark:text-gray-200 dark:bg-[#121212] min-h-screen">
    <main class="max-w-[500px] mx-auto px-4 py-6">
      <!-- Empty State -->
      <div
        v-if="favorites.length === 0"
        class="flex flex-col items-center justify-center py-16 text-center"
      >
        <i class="fas fa-heart text-5xl text-gray-400 mb-4"></i>
        <h2 class="text-xl text-gray-600 dark:text-gray-300 mb-2">
          هنوز مورد علاقه‌ای ندارید
        </h2>
        <p class="text-gray-500 dark:text-gray-400">
          قهوه‌های مورد علاقه خود را اینجا ذخیره کنید
        </p>
      </div>

      <!-- Favorites List -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          v-for="item in favorites"
          :key="item.id"
          class="bg-white dark:bg-[#2a2a2a] rounded-xl overflow-hidden shadow-lg relative"
        >
          <button
            @click="removeFromFavorite(item.id)"
            class="absolute top-2 left-2 text-gray-400 hover:text-red-500 z-10"
          >
            <i class="fas fa-times-circle text-xl"></i>
          </button>
          <img
            :src="item.image"
            alt="Coffee"
            class="w-full h-40 object-cover"
          />
          <div class="p-4">
            <div class="flex justify-between items-start mb-2 dark:text-white">
              <h3 class="font-bold text-lg">{{ item.title }}</h3>
              <span class="font-bold">{{ item.price }} تومان</span>
            </div>
            <p class="text-gray-600 dark:text-gray-400 text-sm mb-4">
              {{ item.description }}
            </p>
            <button
              class="coffee-brown text-white w-full py-2 rounded-lg flex items-center justify-center gap-2"
            >
              <i class="fas fa-plus"></i>
              <span>افزودن به سبد</span>
            </button>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import pb from "../lib/pb";
import { getFavorites, removeFavorite } from "../lib/favorite";

const favorites = ref([]);

onMounted(async () => {
  const ids = getFavorites();
  if (ids.length > 0) {
    favorites.value = await Promise.all(
      ids.map((id) => pb.collection("posts").getOne(id))
    );
  }
});

function removeFromFavorite(id) {
  removeFavorite(id);
  favorites.value = favorites.value.filter((p) => p.id !== id);
}
</script>

<style scoped>
.coffee-brown {
  background-color: #b87751;
}
.coffee-brown-text {
  color: #b87751;
}
</style>
