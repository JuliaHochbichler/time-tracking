<script setup>
import ModalNewTask from './ModalNewTask.vue';
import ModalEditTask from './ModalEditTask.vue';
const colors = ['#FF00A8', '#FF6A00', '#0B4CF0'];
import { ref, onMounted,computed } from 'vue';
import { getAllTasks, deleteTask, completeTask } from '../services/taskService.js'


const tasks = ref([]);

const activeTasks = computed(()=> tasks.value.filter(task => !task.completed))

const completedTasks = computed(() => tasks.value.filter(task => task.completed))

const selectedTask = ref(null);

const loadTasks = () => {
    getAllTasks()
        .then(response => {
            tasks.value = response.data;
        })
        .catch(error =>{
            console.log('Fehler beim Laden der Tasks', error)
        })
}

onMounted(() => {
    loadTasks();
})

const showModal = ref(false);

const modalType = ref('')

const openModal = (type, task = null) => {
    modalType.value = type;
    selectedTask.value = task;
    showModal.value = true;
};

const closeModal = () => {
    showModal.value = false;
    modalType.value = '';
};

const removeTask = (id) => {
    deleteTask(id)
    .then( () => {
        loadTasks()
    })
    .catch (error => {
        console.log('Der Task konnte nicht gelöscht werden', error)
    })
}

const archiveTask = (task) => {
    completeTask(task.id, !task.completed)
    .then( () => {
        loadTasks()
    })
    .catch (error => {
        console.log('Der Task konnte nicht abgeschlossen werden', error)
    })
}

</script>


<template>
    <div class="p-6 h-screen overflow-y-auto w-full px-4">

        <div class="w-full px-4">
            <h1 class="text-3xl mb-6">Laufende Tasks</h1>

            <div v-for="(task, index) in activeTasks" :key="index" class="p-4 mb-4 rounded text-white relative"
                :style="{ backgroundColor: colors[index % colors.length] }">
                <h2 class="text-xl font-semibold">{{ task.name }}</h2>
                <p class="mt-2">{{ task.description }}</p>
                <i class="fa-solid fa-pen absolute right-1 top-1 m-3" @click="openModal('edit', task)"></i>
                <i class="fa-solid fa-check absolute right-1 bottom-1 m-3 "@click="archiveTask(task)"></i>
                
            </div>
        </div>

        <div class="w-full px-4 mt-10">
        <h1 class="text-3xl mb-6">Abgeschlossene Tasks</h1>

            <div v-for="(task, index) in completedTasks" :key="index" class="p-4 mb-4 rounded text-white relative"
                :style="{ backgroundColor: colors[index % colors.length] }">
                <h2 class="text-xl font-semibold">{{ task.name }}</h2>
                <p class="mt-2">{{ task.description }}</p>
                <i class="fa-solid fa-pen absolute right-1 top-1 m-3" @click="openModal('edit', task)"></i>
                <i class="fa-solid fa-trash-can absolute right-1 bottom-1 m-3 "@click="removeTask(task.id)"></i>
                
            </div></div>
    


        <svg @click="openModal('new')" xmlns="http://www.w3.org/2000/svg" fill="var(--orange)" viewBox="0 0 24 24"
            stroke-width="1.5" stroke="white" class="w-[90px] h-[90px] md:w-[108px] md:h-[108px]
          absolute right-1 bottom-1 cursor-pointer">
            <path stroke-linecap="round" stroke-linejoin="round"
                d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>
        <Teleport to="#modal">
            <ModalNewTask v-if="showModal && modalType === 'new'" 
            @close="closeModal" 
            @added="loadTasks" 
            />
            <ModalEditTask v-if="showModal && modalType === 'edit' && selectedTask"
            @close="closeModal" 
            :task="selectedTask"
            @updated="loadTasks"

            />
        </Teleport>
    </div>
</template>
