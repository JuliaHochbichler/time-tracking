<script setup>
import DatePicker from '@/volt/DatePicker.vue';
</script>

<template>
    <div class="bg-white sm:rounded-tl-2xl sm:rounded-bl-2xl sm:my-8 px-6 py-8 h-full w-full relative flex flex-col">
        <h1 class="text-3xl sm:text-4xl md:text-5xl mt-20 text-center">Reports</h1>

        <div class="overflow-auto m-4 p-4 rounded-md flex-1">
            <div class="bg-[var(--blue)] w-full rounded p-6">


                <div class="flex justify-center items-center gap-22">


                    <div class="flex flex-col items-center justify-center text-white gap-4">
                        <div class="flex items-center gap-2">
                            <input type="checkbox" id="toggle" class="toggleCheckbox" v-model="showProjects" />
                            <label for="toggle" class="toggleContainer">
                                <div>Day</div>
                                <div>Week</div>
                            </label>
                        </div>
                        <img src="/img/graph.jpg" class="h-80 w-auto" alt="Graph" />
                    </div>

                    <div class="flex flex-col gap-4 text-white">
                        <h1 class="text-xl font-semibold">Sort by Project</h1>
                        <div class="flex flex-col gap-2">
                            <button class="bg-white text-black px-4 py-2 rounded">Project 1</button>
                            <button class="bg-white text-black px-4 py-2 rounded">Project 2</button>
                            <button class="bg-white text-black px-4 py-2 rounded">Project 3</button>
                        </div>
                    </div>
                </div>

            </div>

            <h2 class="text-3xl sm:text-4xl md:text-5xl mb-6 mt-8">Monthly Report</h2>
            <div class="bg-[var(--blue)] w-full rounded p-6">
                <div class="flex items-center justify-center flex-wrap gap-6 mt-4">

                    <div class="flex gap-6 flex-wrap items-center">
                        <div class="flex items-center gap-2">
                            <p class="text-white w-16">Start</p>
                            <DatePicker id="start-picker-24h" v-model="startDate" class="w-64" showTime hourFormat="24"
                                placeholder="Select Date" />
                        </div>


                        <div class="flex items-center gap-2">
                            <p class="text-white w-16">End</p>
                            <DatePicker id="end-picker-24h" v-model="endDate" class="w-64" showTime hourFormat="24"
                                placeholder="Select Date" />
                        </div>
                    </div>


                    <div class="flex items-center">
                        <button
                            class="confirm-button bg-white text-black px-6 py-2 rounded hover:bg-gray-200 transition">
                            Export to CSV
                        </button>
                    </div>

                </div>
            </div>


        </div>
    </div>
</template>

<style scoped></style>
