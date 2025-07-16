<script setup>

</script>

<template>

    <div class="order-2 flex justify-end items-center">
        <div class="bg-white rounded-tl-2xl rounded-bl-2xl my-8 px-6 py-8 h-[90vh] w-full relative">

            <!--Benutzerprofil-->

            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                stroke="var(--blue)" class="w-[30px] h-[30px] md:w-[36px] md:h-[36px] absolute top-10 right-8">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975
                m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275
                M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
            </svg>

            <section>
                <h1 class="text-3xl sm:text-4xl md:text-5xl mt-20 ml-10">Willkommen zurück, Julia!</h1>
                <div
                    class="flex flex-col items-center mt-8 gap-4 mt-15 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <h2>Was möchtest du heute machen?</h2>
                    <p class="text-3xl sm:text-4xl md:text-5xl">01h30min</p>
                    <p>Verbrachte Zeit heute</p>
                    <button class="primary-button w-[120px] h-[120px] md:w-[144px] md:h-[144px]
                    ">Start</button>
                </div>
                <!--Neuer Eintrag-->
                <svg xmlns="http://www.w3.org/2000/svg" fill="var(--orange)" viewBox="0 0 24 24" stroke-width="1.5"
                    stroke="white" class="w-[90px] h-[90px] md:w-[108px] md:h-[108px]
          absolute bottom-10 right-8 cursor-pointer">
                    <path stroke-linecap="round" stroke-linejoin="round"
                        d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
            </section>
        </div>
    </div>
 

</template>

<style scoped></style>
