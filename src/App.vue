<template>
  <div id="app">
    <Header />
    <router-view />
    <Footer />
  </div>
</template>

<script>
import Header from './component/Header.vue'
import Footer from './component/Footer.vue'

export default {
  name: 'App',
  components: {
    Header,
    Footer
  }
}
</script>

<style scoped>
/* Basic styling for app shell */
#app { 
  min-height: 100vh;
}
</style>
