<script setup>

import Select from '@/volt/Select.vue';
import DatePicker from '@/volt/DatePicker.vue';
import { ref, onMounted } from 'vue';
import { getAllProjects } from '../services/projectService.js'
import { addTask } from '../services/taskService.js'

const emit = defineEmits(['close', 'added']);

const name = ref('');
const description = ref('')

const selectedProject = ref(null);
const projects = ref([]);

onMounted(() => {
    getAllProjects()
        .then(response => {
            projects.value = response.data
        })
        .catch(error => {
            console.error('Fehler beim Laden der Projekte', error)
        })
})

const endDate = ref(null);
const startDate = ref(null);

const submitTask = () => {
    const taskData = {
        name: name.value,
        description: description.value,
        start_time: startDate.value?.toISOString(),
        end_time: endDate.value?.toISOString(),
        project_id: selectedProject.value?.id ?? null
    }
    addTask(taskData)
        .then(() => {
            emit('added');
            emit('close')
        })
        .catch(error => {
            console.log('Fehler beim Speichern', error)
        })
}
</script>

<template>
    <div class="fixed inset-0 bg-black/70 flex flex-col items-center justify-center z-50">
        <h1 class="text-3xl sm:text-4xl md:text-5xl mb-4 text-white">New Task</h1>
        <div class="bg-[var(--blue)] text-black rounded-lg shadow-xl p-6 w-80" role="dialog" aria-modal="true">

            <div class="w-full max-w-sm">
                <label for="email" class="block text-sm font-medium text-white mb-1">Name</label>
                <div class="relative">
                    <input type="name" id="name" v-model="name"
                        class="w-full rounded-md py-2 bg-white pl-3 pr-10 focus:outline-none focus:ring-2 focus:ring-[var(--orange)]"
                        placeholder="Taskname" />
                    <i
                        class="fa-solid fa-pencil absolute right-3 top-5.5 transform -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none"></i>
                </div>

                <label for="description" class="block text-sm font-medium text-white mb-1 mt-4">Description</label>
                <div class="relative">
                    <input type="description" id="description" v-model="description"
                        class="w-full rounded-md py-2 bg-white pl-3 pr-10 focus:outline-none focus:ring-2 focus:ring-[var(--orange)]"
                        placeholder="Description" />
                    <i
                        class="fa-solid fa-pencil absolute right-3 top-5.5 transform -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none"></i>
                </div>


                <div>
                    <div class="card flex items-center gap-4 mt-4">
                        <p class="text-white w-16">Start</p>
                        <DatePicker id="start-picker-24h" v-model="startDate" class="w-64" showTime hourFormat="24"
                            placeholder="Select Date" />
                    </div>

                    <div class="card flex items-center gap-4 mt-4">
                        <p class="text-white w-16">End</p>
                        <DatePicker id="end-picker-24h" v-model="endDate" class="w-64" showTime hourFormat="24"
                            placeholder="Select Date" />
                    </div>
                    <div class="card flex justify-center mt-4">
                        <Select v-model="selectedProject" :options="projects" optionLabel="name"
                            placeholder="Select a Project" class="w-full" />
                    </div>
                </div>

            </div>

        </div>
        <div class="flex justify-center space-x-4 mt-4">
            <button @click="$emit('close')" class="decline-button">NO</button>
            <button @click="submitTask" class="confirm-button">YES</button>

        </div>
    </div>
</template>

<style scoped></style>