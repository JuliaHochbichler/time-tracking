<script setup>
import Sidebar from './Sidebar.vue';
</script>

<template>
  <div class="grid grid-rows-[85%_15%] sm:grid-cols-[25%_75%] h-screen">
    <!-- Sidebar-->
     <div class="order-2 sm:order-1 h-full">
      <Sidebar />
    </div>
    <!-- Hauptinhalt-->
   <div class="order-1 sm:order-2 h-full">
      <router-view/>
    </div>
  </div>
</template>

<style scoped>

</style>
