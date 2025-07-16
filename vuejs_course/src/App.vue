<script setup>
import Welcome from './components/pages/Welcome.vue';
import Layout from './components/Layouts/Layout.vue';
import Dashboard from './components/pages/Dashboard/Dashboard.vue';
import Workout from './components/pages/Workout.vue';

import { ref, computed, onMounted } from 'vue';
import { workoutProgram } from './utils';

const defaultData = {}
for (let workoutIdx in workoutProgram) {
  const workoutData = workoutProgram[workoutIdx];

  defaultData[workoutIdx] = {}

  for (let e of workoutData.workout) {
    defaultData[workoutIdx][e.name] = ''
  }
}
const selectedDisplay = ref(1);
const data = ref(defaultData)
const selectedWorkout = ref(-1);

const isWorkoutComplete = computed(()=> {
  const currWorkout = data.value?.[selectedWorkout.value]
  if (!currWorkout) {return false};

  const isCompleteCheck = Object.values(currWorkout).every(ex => !!ex)
  console.log('isWorkoutComplete', isCompleteCheck);
  return isCompleteCheck;
})

const firstIncompleteWorkoutIndex = computed(() => {
  const allWorkouts = data.value;
  if (!allWorkouts) {return -1};

  for(const [index, workout] of Object.entries(allWorkouts)) {
    const isCompleteCheck = Object.values(workout).every(ex => !!ex);
    if (!isCompleteCheck) {
      return parseInt(index);
  }
  }
  return -1;
})


function handleChangeDisplay(idx) {
  selectedDisplay.value = idx;
}

function handleSelectWorkout(idx) {
  selectedDisplay.value = 3;
  selectedWorkout.value = idx;
}

function handleSaveWorkout(){
  localStorage.setItem('workouts', JSON.stringify(data.value));

  selectedDisplay.value = 2;

  selectedWorkout.value = -1;
}

function handleResetPlan() {
  selectedDisplay.value = 2;
  selectedWorkout.value = -1;
  data.value = defaultData;
  localStorage.removeItem('workouts');
}

onMounted(()=> {
  if(!localStorage) {return}
  if(localStorage.getItem('workouts')) {
    const savedData = JSON.parse(localStorage.getItem('workouts'));
    data.value = savedData;
    selectedDisplay.value = 2;
  }

});

</script>

<template>
  <Layout>
    <!-- PAGE 1-->
    <Welcome :handleChangeDisplay="handleChangeDisplay" v-if="selectedDisplay == 1" />
    <!-- PAGE 2 -->

    <Dashboard :handleResetPlan="handleResetPlan" :firstIncompleteWorkoutIndex="firstIncompleteWorkoutIndex" :handleSelectWorkout="handleSelectWorkout" v-if="selectedDisplay == 2" />
    <!-- PAGE 3 -->
    <Workout
      :handleSaveWorkout="handleSaveWorkout"
      :isWorkoutComplete="isWorkoutComplete"
      :data="data"
      :selectedWorkout="selectedWorkout"
      v-if="workoutProgram?.[selectedWorkout]"
      />
  </Layout>
</template>

<style scoped></style>
