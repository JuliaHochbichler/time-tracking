<script setup>
import TaskView from '@/components/TaskView.vue';
import ProjectView from '@/components/ProjectView.vue';
import ModalNewTask from '@/components/ModalNewTask.vue';
import ModalNewProject from '@/components/ModalNewProject.vue';
import { ref } from 'vue';
const showProjects = ref(false);

import ModalConfirm from './ModalNewTask.vue';



const show = ref(false);

const openConfirm = () => {
  show.value = true;
}

const closeConfirm = () => {
  show.value = false;
}

</script>

<template>
  <div class="flex items-center flex-col bg-white sm:rounded-tl-2xl sm:rounded-bl-2xl sm:my-8 px-6 py-8 h-full w-full relative">


    <h1 class="text-3xl sm:text-4xl md:text-5xl mt-20 ml-10">Das ist Overview</h1>
    <div class="mt-8 mb-8">
      <input type="checkbox" id="toggle" class="toggleCheckbox" v-model="showProjects" />
      <label for="toggle" class='toggleContainer'>
        <div>Tasks</div>
        <div>Projects</div>
      </label>
    </div>
    <TaskView v-if="!showProjects" />
    <ProjectView v-else />
    <Teleport to="#modal">
      <ModalConfirm v-if="show" @close="closeConfirm"></ModalConfirm>
    </Teleport>


  </div>


</template>

<style scoped></style>
