<script setup>
import DatePicker from '@/volt/DatePicker.vue';
import Chart from 'chart.js/auto';
import { getProjectNames } from '@/services/reportingService';
import { onMounted, ref } from 'vue';

const chartRef = ref(null);

const namesOfAllProjects = ref();

const loadAllProjects = async () => {
  try{
    const response = await getProjectNames();
    namesOfAllProjects.value = response.data.names;
  }
  catch (error) {
    console.error('Error loading projects:', error);
  }
}
onMounted(() => {
  loadAllProjects();
  new Chart(chartRef.value, {
    type: 'bar',
    data: {
      labels: ['Project A', 'Project B', 'Project C'],
      datasets: [{
        label: 'Arbeitstunden',
        data: [12, 19, 3]
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
});
</script>


<template>
  <div class="flex flex-col h-full w-full px-6 py-8 sm:my-8 bg-white">

    <h1 class="text-3xl sm:text-4xl md:text-5xl mt-20 text-center">{{ namesOfAllProjects }}</h1>

    <div class="overflow-auto mt-6 rounded-md w-full">

      <!-- Toggle + Graph + Project Buttons -->
      <div class="bg-[var(--blue)] w-full rounded p-6">
        <div class="flex flex-col lg:flex-row justify-between items-center gap-6 px-4 w-full">


          <!-- Toggle & Graph -->
          <div class="flex flex-col items-center justify-center text-white gap-4 w-full">
            <div class="flex items-center gap-2">
              <input type="checkbox" id="toggle" class="toggleCheckbox" v-model="showProjects" />
              <label for="toggle" class="toggleContainer">
                <div>Day</div>
                <div>Week</div>
              </label>
            </div>
            <div class="w-full flex justify-center my-8">
              <canvas ref="chartRef" class="w-full max-w-[800px] h-[400px] bg-white rounded shadow-md"></canvas>
            </div>

          </div>

          <!-- Project Buttons -->
          <div class="flex flex-col gap-4 text-white w-full lg:w-auto items-center">
            <h1 class="text-xl font-semibold text-center">Sort by Project</h1>
            <div class="flex flex-col gap-2 w-full max-w-xs">
              <button class="bg-white text-black px-4 py-2 rounded">Project 1</button>
              <button class="bg-white text-black px-4 py-2 rounded">Project 2</button>
              <button class="bg-white text-black px-4 py-2 rounded">Project 3</button>
            </div>
          </div>

        </div>
      </div>


      <!-- Monthly Report -->
      <h2 class="text-3xl sm:text-4xl md:text-5xl mb-6 mt-8 text-center">Monthly Report</h2>

      <div class="bg-[var(--blue)] w-full rounded p-6">
        <div class="flex flex-col items-center justify-center gap-6 mt-4">

          <!-- Date Pickers -->
          <div class="flex flex-col sm:flex-row gap-6 items-center w-full justify-center">
            <div class="flex items-center gap-2 w-full max-w-xs">
              <p class="text-white w-16">Start</p>
              <DatePicker id="start-picker-24h" v-model="startDate" class="w-full sm:w-64" showTime hourFormat="24"
                placeholder="Select Date" />
            </div>

            <div class="flex items-center gap-2 w-full max-w-xs">
              <p class="text-white w-16">End</p>
              <DatePicker id="end-picker-24h" v-model="endDate" class="w-full sm:w-64" showTime hourFormat="24"
                placeholder="Select Date" />
            </div>
          </div>

          <!-- Export Button -->
          <div>
            <button class="confirm-button bg-white text-black px-6 py-2 rounded hover:bg-gray-200 transition">
              Export to CSV
            </button>
          </div>

        </div>
      </div>

    </div>
  </div>
</template>



<style scoped></style>
