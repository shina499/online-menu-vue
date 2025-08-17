<template>
    <footer class="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 bg-opacity-90 backdrop-blur-sm py-3 px-6">
        <div class="flex justify-around items-center">
            <router-link to="/" :class="['nav-item flex flex-col items-center text-sm', $route.path === '/' ? 'text-[#b87751]' : 'text-gray-400 dark:text-gray-300']">
                <i class="fas fa-home text-2xl mb-1"></i>
                <span>خانه</span>
            </router-link>
            <a href="#search" class="nav-item flex flex-col items-center text-sm text-gray-400 dark:text-gray-300">
                <i class="fas fa-search text-2xl mb-1"></i>
                <span>جستجو</span>
            </a>
            <router-link to="/favorite" :class="['nav-item flex flex-col items-center text-sm', $route.path === '/favorite' ? 'text-[#b87751]' : 'text-gray-400 dark:text-gray-300']">
                <i class="fas fa-heart text-2xl mb-1"></i>
                <span>علاقه‌مندی‌ها</span>
            </router-link>
        </div>
    </footer>
</template>

<script>
export default {
  name: 'Footer'
}
</script>

<style scoped>
.nav-item {
  transition: all 0.3s ease;
}

.nav-item:hover {
  color: #b87751;
}


</style>
