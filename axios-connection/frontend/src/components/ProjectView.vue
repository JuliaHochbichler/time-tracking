<script setup>
import ModalEditProject from './ModalEditProject.vue';
import ModalNewProject from './ModalNewProject.vue';
const colors = ['#FF00A8', '#FF6A00', '#0B4CF0']
import { ref, onMounted, computed } from 'vue';
import { getAllProjects, deleteProject, completeProject } from '@/services/projectService';

const selectedProject = ref(null);
const modalType = ref('');
const projects = ref([]);

const activeProjects = computed(() => projects.value.filter(project => !project.completed))
const completedProjects = computed(() => projects.value.filter(project => project.completed))

const archiveProjects = (project) => {
    completeProject(project.id, !project.completed)
    .then(() => {
            loadProjects()
    })
    .catch(error => {
            console.log('Das Projekt konnte nicht abgeschlossen werden', error)
        })
    }

const removeProject = (id) => {
    deleteProject(id)
        .then(() => {
            loadProjects()
        })
        .catch(error => {
            console.log('Das Projekt konnte nicht gelöscht werden', error)
        })
}


const loadProjects = () => {
    getAllProjects()
        .then(response => {
            projects.value = response.data;
        })
        .catch(error => {
            console.log('Fehler beim Laden der Projekte', error)
        })
}

onMounted(() => {
    loadProjects()
})

const showModal = ref(false);

const openModal = (type, project = null) => {
    modalType.value = type;
    selectedProject.value = project
    showModal.value = true;
};

const closeModal = () => {
    showModal.value = false;
    modalType.value = '';
};


</script>


<template>
    <div class="p-6 h-screen overflow-y-auto w-full px-4">

        <div class="w-full px-4">
            <h1 class="text-3xl mb-6">Laufende Projekte</h1>

            <div v-for="(project, index) in activeProjects" :key="index" class="p-4 mb-4 rounded text-white relative"
                :style="{ backgroundColor: colors[index % colors.length] }">
                <h2 class="text-xl font-semibold">{{ project.name }}</h2>
                <p class="mt-2">{{ project.description }}</p>
                <i class="fa-solid fa-pen absolute right-1 top-1 m-3" @click="openModal('edit', project)"></i>
                <i class="fa-solid fa-check absolute right-1 bottom-1 m-3 " @click="archiveProjects(project)"></i>
            </div>
        </div>

         <div class="w-full px-4">
            <h1 class="text-3xl mb-6">Abgeschlossene Projekte</h1>

            <div v-for="(project, index) in completedProjects" :key="index" class="p-4 mb-4 rounded text-white relative"
                :style="{ backgroundColor: colors[index % colors.length] }">
                <h2 class="text-xl font-semibold">{{ project.name }}</h2>
                <p class="mt-2">{{ project.description }}</p>
                <i class="fa-solid fa-pen absolute right-1 top-1 m-3" @click="openModal('edit', project)"></i>
                <i class="fa-solid fa-trash-can absolute right-1 bottom-1 m-3 " @click="removeProject(project.id)"></i>
            </div>
        </div>

        <svg @click="openModal('new')" xmlns="http://www.w3.org/2000/svg" fill="var(--orange)" viewBox="0 0 24 24"
            stroke-width="1.5" stroke="white" class="w-[90px] h-[90px] md:w-[108px] md:h-[108px]
          absolute right-8 bottom-10 cursor-pointer">
            <path stroke-linecap="round" stroke-linejoin="round"
                d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>
        <Teleport to="#modal">
            <ModalEditProject v-if="showModal && modalType === 'edit' && selectedProject" @close="closeModal"
                :project="selectedProject" @updated="loadProjects"></ModalEditProject>
            <ModalNewProject v-if="showModal && modalType === 'new'" @close="closeModal" @added="loadProjects">
            </ModalNewProject>
        </Teleport>
    </div>
</template>
