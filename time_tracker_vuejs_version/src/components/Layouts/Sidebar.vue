<script setup>
// Keine Logik notwendig
</script>

<template>

<!--Sidebar für Desktop-->
    <section class="hidden sm:flex flex-col justify-center items-stretch h-screen">
      <nav>
        <ul class="flex flex-col justify-start items-start w-full">
  <!-- Reports -->
  <li class="p-6 w-full hover:bg-[var(--light-blue)] transition-colors duration-200 hover:border-r-8 border-blue-300">
    <p class="flex items-center gap-3 text-white text-2xl md:text-3xl">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none"
           viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"
           class="w-6 h-6 md:w-9 md:h-9 shrink-0">
        <path stroke-linecap="round" stroke-linejoin="round"
              d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9
              M6 20.25h12A2.25 2.25 0 0 0 20.25 18V6A2.25 2.25 0 0 0 18 3.75H6A2.25 2.25 0 0 0 3.75 6v12A2.25 2.25 0 0 0 6 20.25Z" />
      </svg>
      <span class="whitespace-nowrap">Reports</span>
    </p>
  </li>

  <!-- Dashboard -->
  <li class="p-6 w-full hover:bg-[var(--light-blue)] transition-colors duration-200 hover:border-r-8 border-blue-300">
    <p class="flex items-center gap-3 text-white text-2xl md:text-3xl">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none"
           viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"
           class="w-6 h-6 md:w-9 md:h-9 shrink-0">
        <path stroke-linecap="round" stroke-linejoin="round"
              d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
      <span class="whitespace-nowrap">Dashboard</span>
    </p>
  </li>

  <!-- Overview -->
  <li class="p-6 w-full hover:bg-[var(--light-blue)] transition-colors duration-200 hover:border-r-8 border-blue-300">
    <p class="flex items-center gap-3 text-white text-2xl md:text-3xl">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none"
           viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"
           class="w-6 h-6 md:w-9 md:h-9 shrink-0">
        <path stroke-linecap="round" stroke-linejoin="round"
              d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75
                m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25
                0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5
                1.5 0 0 1-1.06-.44Z" />
      </svg>
      <span class="whitespace-nowrap">Overview</span>
    </p>
  </li>
</ul>

      </nav>
    </section>


<!--Sidebar für mobile Ansicht-->
  <nav class="fixed bottom-0 left-0 w-full bg-var(--blue) text-white flex justify-around py-4 sm:hidden">
        <ul class="flex justify-around w-full">
          <li>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                  viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"
                  class="w-[30px] h-[30px]">
                <path stroke-linecap="round" stroke-linejoin="round"
                      d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9
                        M6 20.25h12A2.25 2.25 0 0 0 20.25 18V6A2.25 2.25 0 0 0 18 3.75H6A2.25 2.25 0 0 0 3.75 6v12A2.25 2.25 0 0 0 6 20.25Z" />
              </svg>
          </li>

          <li>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                  viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"
                  class="w-[30px] h-[30px]">
                <path stroke-linecap="round" stroke-linejoin="round"
                      d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
          </li>

          <li>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                  viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"
                  class="w-[30px] h-[30px]">
                <path stroke-linecap="round" stroke-linejoin="round"
                      d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75
                        m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25
                        0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5
                        1.5 0 0 1-1.06-.44Z" />
              </svg>
          </li>
        </ul>
</nav>
</template>

<style scoped>

</style>
