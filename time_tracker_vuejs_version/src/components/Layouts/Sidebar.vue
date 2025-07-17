<script setup>
// Keine Logik notwendig
</script>

<template>

 <!--Sidebar-->
<div class="flex h-full items-center sm:h-screen sm:items-center sm:justify-center">
  <ul class="flex w-full flex-row items-start justify-evenly sm:flex-col sm:items-start sm:space-y-4">
    
    <router-link to="/overview">
    <li class="flex w-full flex-row items-center justify-center gap-4 p-6 transition-colors duration-200 hover:border-r-8 hover:bg-[var(--light-blue)] border-blue-300 sm:justify-start sm:items-center">
      <i class="fa-solid fa-folder text-3xl" style="color:#ffff"></i>
      <p class="hidden text-white sm:flex sm:text-lg md:text-xl lg:text-2xl">Overview</p>
    </li>
    </router-link>

<router-link to="/">
    <li class="flex w-full flex-row items-center justify-center gap-4 p-6 transition-colors duration-200 hover:border-r-8 hover:bg-[var(--light-blue)] border-blue-300 sm:justify-start sm:items-center">
      <i class="fa-solid fa-house text-3xl" style="color:#ffff"></i>
      <p class="hidden text-white sm:flex sm:text-lg md:text-xl lg:text-2xl">Dashboard</p>
    </li>
</router-link>
<router-link to="/reports">
    <li class="flex w-full flex-row items-center justify-center gap-4 p-6 transition-colors duration-200 hover:border-r-8 hover:bg-[var(--light-blue)] border-blue-300 sm:justify-start sm:items-center">
      <i class="fa-solid fa-chart-simple text-3xl" style="color:#ffff"></i>
      <p class="hidden text-white sm:flex sm:text-lg md:text-xl lg:text-2xl">Reports</p>
    </li>
</router-link>
  </ul>
</div>

</template>

<style scoped></style>
