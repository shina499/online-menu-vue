<template>
    <header class="w-full py-4 px-6 flex justify-between items-center bg-opacity-80 bg-gray-50 dark:bg-gray-900 backdrop-blur-sm">
        <div class="text-2xl font-bold dark:text-white text-black">
            <span class="text-[#b87751]">قهوه  </span>تایم
        </div>
        <div class="flex items-center gap-4">
            <button 
                @click="toggleTheme" 
                class="w-10 h-10 rounded-full flex items-center justify-center border-2 border-[#b87751] bg-white dark:bg-[#1a1a1a] text-[#b87751] transition-all duration-200" 
                title="تغییر حالت روشن/تیره"
            >
                <i :class="themeIcon" class="fas"></i>
            </button>
        </div>
    </header>
</template>

<script>
export default {
  name: 'Header',
  data() {
    return {
      isDark: false
    }
  },
  computed: {
    themeIcon() {
      return this.isDark ? 'fa-sun' : 'fa-moon'
    }
  },
  mounted() {
    // Check if dark mode is enabled
    this.isDark = document.documentElement.classList.contains('dark')
  },
  methods: {
    toggleTheme() {
      this.isDark = !this.isDark
      if (this.isDark) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    }
  }
}
</script>