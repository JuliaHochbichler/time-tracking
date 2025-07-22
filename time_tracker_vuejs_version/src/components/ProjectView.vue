<script setup>
import ModalEditProject from './ModalEditProject.vue';
import ModalNewProject from './ModalNewProject.vue';
const colors = ['#FF00A8', '#FF6A00', '#0B4CF0']
import { ref } from 'vue'

const modalType = ref(''); 

const showModal = ref(false);

const openModal = (type) => {
  modalType.value = type; 
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  modalType.value = '';
};


const entries = ref([
    { title: 'Task 1', description: 'Beschreibung 1' },
    { title: 'Task 2', description: 'Beschreibung 2' },
    { title: 'Task 3', description: 'Beschreibung 3' },
    { title: 'Task 4', description: 'Beschreibung 4' },
    { title: 'Task 5', description: 'Beschreibung 5' },
    { title: 'Task 6', description: 'Beschreibung 6' }
])

</script>


<template>
    <div class="p-6 h-screen overflow-y-auto w-full px-4">

        <div class="w-full px-4">
            <h1 class="text-3xl mb-6 text-black">Das ist Projektansicht</h1>

            <div v-for="(entry, index) in entries" :key="index" class="p-4 mb-4 rounded text-white relative"
                :style="{ backgroundColor: colors[index % colors.length] }">
                <h2 class="text-xl font-semibold">{{ entry.title }}</h2>
                <p class="mt-2">{{ entry.description }}</p>
                <i class="fa-solid fa-pen absolute right-1 top-1 m-3" @click="openModal('edit')"></i>
            </div>
        </div>

        <svg @click="openModal('new')" xmlns="http://www.w3.org/2000/svg" fill="var(--orange)" viewBox="0 0 24 24"
            stroke-width="1.5" stroke="white" class="w-[90px] h-[90px] md:w-[108px] md:h-[108px]
          absolute bottom-10 right-8 cursor-pointer">
            <path stroke-linecap="round" stroke-linejoin="round"
                d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>
        <Teleport to="#modal">
            <ModalEditProject v-if="showModal && modalType=== 'edit'" @close="closeModal"></ModalEditProject>
            <ModalNewProject v-if="showModal && modalType==='new'" @close="closeModal"></ModalNewProject>
        </Teleport>
    </div>
</template>
