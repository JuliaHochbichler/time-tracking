<<script setup>
import Sidebar from './Sidebar.vue';
</script>

<template>
  <div class="grid grid-cols-1 sm:grid-cols-[25%_75%] h-screen">
    <!-- Sidebar-->
     <div class="order-1 ">
      <Sidebar />
    </div>
    <!-- Hauptinhalt-->
   <div class="overflow-y-auto order-2 sm:order-2 mb-17 sm:mb-0">
      <slot />
    </div>
  </div>
</template>

<style scoped>

</style>
