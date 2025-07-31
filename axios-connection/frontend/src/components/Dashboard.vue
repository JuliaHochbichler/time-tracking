<script setup>
import ModalConfirm from './ModalNewTask.vue';
import { getSpentTime } from '@/services/reportingService';
import { ref, onMounted } from "vue";

const show = ref(false);

const openConfirm = () => {
    show.value = true;
}

const closeConfirm = () => {
    show.value = false;
}

const timeSpentToday = ref();

const loadSpentTime = async () => {
  const response = await getSpentTime();
  timeSpentToday.value = response.data.hours;
};

let interval;
onMounted(() => {
  loadSpentTime();
  interval = setInterval(() => {
    loadSpentTime();
  }, 60000); 
});


</script>

<template>


    <div class="bg-white sm:rounded-tl-2xl sm:rounded-bl-2xl sm:my-8 px-6 py-8 h-full w-full relative">

        <!--Benutzerprofil-->

        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="var(--blue)"
            class="w-[30px] h-[30px] md:w-[36px] md:h-[36px] absolute top-10 right-8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975
                m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275
                M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        </svg>

        <section>
            <h1 class="text-3xl sm:text-4xl md:text-5xl mt-20 ml-10">Willkommen zurück, Julia!</h1>
            <div
                class="flex flex-col items-center mt-8 gap-4 mt-15 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <h2 class="pb-3">Du hast bereits heute</h2>
                <p class="text-3xl sm:text-4xl md:text-5xl">{{ timeSpentToday }} Stunden</p>
                <p>mit diversen Aufgaben verbracht</p>
                
            </div>
            <!--Neuer Eintrag-->
            <svg @click="openConfirm" xmlns="http://www.w3.org/2000/svg" fill="var(--orange)" viewBox="0 0 24 24" stroke-width="1.5"
                stroke="white" class="w-[90px] h-[90px] md:w-[108px] md:h-[108px]
          absolute bottom-1 right-1 cursor-pointer">
                <path stroke-linecap="round" stroke-linejoin="round"
                    d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
        </section>

        <div class="flex justify-center items-center">
            <Teleport to="#modal">
            <ModalConfirm v-if="show" @close="closeConfirm"></ModalConfirm></Teleport>
        </div>
    </div>


</template>

<style scoped></style>
