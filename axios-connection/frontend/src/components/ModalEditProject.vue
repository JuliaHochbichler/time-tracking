<script setup>
import { updateProject } from '@/services/projectService';
import DatePicker from '@/volt/DatePicker.vue';
import { ref, watch } from 'vue';

const emit = defineEmits(['close', 'updated'])

const props = defineProps({
    project: {
        type: Object,
        required: true
    }
});

const name = ref('');
const description = ref('');
const startDate = ref(null);
const endDate = ref(null);

watch(
    () => props.project,
    (project) => {
        if (project) {
            name.value = project.name;
            description.value = project.description;
            startDate.value = new Date(project.start_time);
            endDate.value = new Date(project.end_time);
        }
    },
    { immediate: true }
);

const submitEdit = () => {
    const updatedData = {
        name: name.value,
        description: description.value,
        start_time: startDate.value.toISOString(),
        end_time: endDate.value.toISOString()
    }

    updateProject(props.project.id, updatedData)
        .then(() => {
            emit('updated')
            emit('close')
        })
        .catch(error => {
            console.error('Beim Aktualisieren des Projektes ist ein Fehler aufgetreten', error)
        })

}
</script>

<template>
    <div class="fixed inset-0 bg-black/70 flex flex-col items-center justify-center z-50 ">
        <h1 class="text-3xl sm:text-4xl md:text-5xl mb-4 text-white">Edit Project</h1>
        <div class="bg-[var(--blue)] text-black rounded-lg shadow-xl p-6 w-80 " role="dialog" aria-modal="true">

            <div class="w-full max-w-sm">
                <label for="email" class="block text-sm font-medium text-white mb-1">Name</label>
                <div class="relative">
                    <input type="name" id="name"
                        class="w-full rounded-md py-2 bg-white pl-3 pr-10 focus:outline-none focus:ring-2 focus:ring-[var(--orange)]"
                        placeholder="Projectname" v-model="name" />
                    <i
                        class="fa-solid fa-pencil absolute right-3 top-5.5 transform -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none"></i>
                </div>

                <label for="description" class="block text-sm font-medium text-white mb-1 mt-4">Description</label>
                <div class="relative">
                    <input type="description" id="description"
                        class="w-full rounded-md py-2 bg-white pl-3 pr-10 focus:outline-none focus:ring-2 focus:ring-[var(--orange)]"
                        placeholder="Description" v-model="description" />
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
                </div>

            </div>

        </div>
        <div class="flex justify-center space-x-4 mt-4">
            <button @click="$emit('close')" class="decline-button">NO</button>
            <button @click="submitEdit" class="confirm-button">YES</button>

        </div>
    </div>
</template>

<style scoped></style>