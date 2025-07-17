<script setup>
// Keine Logik notwendig
</script>

<template>

    <!--Sidebar-->
    <div class="flex h-full items-center sm:h-screen sm:items-center sm:justify-center">
        <ul class="flex w-full flex-row items-start justify-evenly sm:flex-col sm:items-start sm:space-y-4">


            <li class="w-full">
                <router-link to="/overview"
                    class="flex w-full flex-row items-center justify-center gap-4 p-6 transition-colors duration-200 hover:border-r-8 hover:bg-[var(--light-blue)] border-blue-300 sm:justify-start sm:items-center"
                    exact-active-class="bg-[var(--light-blue)]">
                    <i class="fa-solid fa-folder text-3xl text-white"></i>
                    <p class="hidden sm:flex sm:text-lg md:text-xl lg:text-2xl text-white">Overview</p>
                </router-link>
            </li>

            <li class="w-full">
                <router-link to="/"
                    class="flex w-full flex-row items-center justify-center gap-4 p-6 transition-colors duration-200 hover:border-r-8 hover:bg-[var(--light-blue)] border-blue-300 sm:justify-start sm:items-center"
                    exact-active-class="bg-[var(--light-blue)]">
                    <i class="fa-solid fa-house text-3xl text-white"></i>
                    <p class="hidden sm:flex sm:text-lg md:text-xl lg:text-2xl text-white">Dashboard</p>
                </router-link>
            </li>


            <li class="w-full">
                <router-link to="/reports"
                    class="flex w-full flex-row items-center justify-center gap-4 p-6 transition-colors duration-200 hover:border-r-8 hover:bg-[var(--light-blue)] border-blue-300 sm:justify-start sm:items-center"
                    exact-active-class="bg-[var(--light-blue)]">
                    <i class="fa-solid fa-chart-simple text-3xl text-white"></i>
                    <p class="hidden sm:flex sm:text-lg md:text-xl lg:text-2xl text-white">Reports</p>
                </router-link>
            </li>

        </ul>
    </div>

</template>

<style scoped></style>
