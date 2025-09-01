<script setup>
import DatePicker from '@/volt/DatePicker.vue';
import Chart from 'chart.js/auto';
import { getProjectNames, getProjectHours, getProjectTaskHours, exportTasksCsv } from '@/services/reportingService';
import { onMounted, onBeforeUnmount, ref, shallowRef, markRaw, computed, watch } from 'vue';



const chartRef = ref(null);
const chart = shallowRef(null); // nicht tief reaktiv machen
const namesOfAllProjects = ref([]);

const selectedProject = ref(null);

function toggleProject(p) {
  if (selectedProject.value?.id === p.id) {
    selectedProject.value = null;
  } else {
    selectedProject.value = p;
  }
  refreshChart(); // direkt neu laden
}


const mode = ref('day');
const offset = ref(0);

const startDate = ref(null);
const endDate = ref(null);

// Button aktivieren, wenn beide Daten gesetzt und Reihenfolge korrekt
const canExportMonthly = computed(() => {
  if (!startDate.value || !endDate.value) return false
  return new Date(startDate.value).getTime() <= new Date(endDate.value).getTime()
})

// CSV-Export aus den DatePickern
async function exportMonthlyCsv() {
  if (!canExportMonthly.value) return
  // deine toISO-Funktion nutzt TZ-sicher YYYY-MM-DD
  const start = toISO(new Date(startDate.value))
  const end = toISO(new Date(endDate.value))
  try {
    const res = await exportTasksCsv(start, end) // aus reportingService, responseType:'blob'
    const cd = res.headers['content-disposition'] || ''
    const match = /filename\*?=(?:UTF-8''|")?([^\";]+)/i.exec(cd)
    const filename = match ? decodeURIComponent(match[1]) : `tasks_${start}_to_${end}.csv`

    const url = URL.createObjectURL(res.data)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  } catch (err) {
    console.error('CSV-Export fehlgeschlagen:', err)
    alert('CSV-Export fehlgeschlagen.')
  }
}


// Datum zu ISO-Wert (YYYY-MM-DD)
const toISO = d => new Date(d.getTime() - d.getTimezoneOffset() * 60000)
  .toISOString().slice(0, 10);

// Wochenstart (ISO, Montag)
const startOfIsoWeek = d => {
  const x = new Date(d); x.setHours(0, 0, 0, 0);
  const wd = (x.getDay() + 6) % 7; // Mo=0
  x.setDate(x.getDate() - wd);
  return x;
};

// Zeitraum (day/week) berechnen
const range = computed(() => {
  const now = new Date(); now.setHours(0, 0, 0, 0);
  if (mode.value === 'day') {
    const s = new Date(now);
    s.setDate(s.getDate() + offset.value);
    return { start: toISO(s), end: toISO(s) };
  } else {
    const s = startOfIsoWeek(now);
    s.setDate(s.getDate() + 7 * offset.value);
    const e = new Date(s);
    e.setDate(e.getDate() + 6);
    return { start: toISO(s), end: toISO(e) };
  }
});

// Datumslabel für Überschrift
const dateLabel = computed(() => {
  const fmt = new Intl.DateTimeFormat('de-AT', { day: '2-digit', month: 'short', year: 'numeric' });
  const [ys, ms, ds] = range.value.start.split('-');
  const [ye, me, de] = range.value.end.split('-');
  const s = fmt.format(new Date(+ys, +ms - 1, +ds));
  const e = fmt.format(new Date(+ye, +me - 1, +de));
  return (range.value.start === range.value.end) ? s : `${s} – ${e}`;
});

// Projekte laden (optional für spätere Filterbuttons)
const loadAllProjects = async () => {
  try {
    const response = await getProjectNames();
    namesOfAllProjects.value = Array.isArray(response.data) ? response.data : [];
  } catch (error) {
    console.error('Error loading projects:', error);
    namesOfAllProjects.value = [];
  }
};

// Chart sicher erstellen
const ensureChart = () => {
  if (!chart.value && chartRef.value) {
    const ctx = chartRef.value.getContext('2d');
    chart.value = markRaw(new Chart(ctx, {
      type: 'bar',
      data: {
        labels: [],
        datasets: [{ label: 'Arbeitsstunden', data: [] }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: { y: { beginAtZero: true } }
      }
    }));
  }
};

// Chartdaten neu laden
const refreshChart = async () => {
  ensureChart();
  if (!chart.value) return;

  try {
    const { start, end } = range.value;

    if (selectedProject.value) {
      // TASKS für das ausgewählte Projekt
      const { data } = await getProjectTaskHours(selectedProject.value.id, start, end);
      const rows = Array.isArray(data) ? data : [];
      chart.value.data.labels = rows.map(r => r?.task_name ?? 'Unbenannt');
      chart.value.data.datasets[0].label = `Arbeitsstunden – ${selectedProject.value.name}`;
      chart.value.data.datasets[0].data = rows.map(r => Number(r?.hours) || 0);
    } else {
      // ALLE PROJEKTE (Standard)
      const { data } = await getProjectHours(start, end);
      const rows = Array.isArray(data) ? data : [];
      chart.value.data.labels = rows.map(r => r?.name ?? 'Unbenannt');
      chart.value.data.datasets[0].label = 'Arbeitsstunden – Projekte';
      chart.value.data.datasets[0].data = rows.map(r => Number(r?.hours) || 0);
    }

    chart.value.update('none');
  } catch (err) {
    console.error('Fehler beim Laden der Reportdaten:', err);
    chart.value.data.labels = [];
    chart.value.data.datasets[0].data = [];
    chart.value.update('none');
  }
};

onMounted(async () => {
  await Promise.allSettled([loadAllProjects(), refreshChart()]);
});

onBeforeUnmount(() => {
  try { chart.value?.destroy(); } catch { }
  chart.value = null;
});

// Navigation
function prev() { offset.value -= 1; }
function next() { offset.value += 1; }

// Toggle Day/Week
const isWeek = computed({
  get: () => mode.value === 'week',
  set: (checked) => { mode.value = checked ? 'week' : 'day'; offset.value = 0; }
});

// Bei Modus/Offset Änderungen neu rendern
watch([mode, offset], refreshChart, { flush: 'post' });
</script>

<template>
  <div class="flex flex-col h-full w-full px-6 py-8 sm:my-8 bg-white">
    <h1 class="text-3xl sm:text-4xl md:text-5xl mt-20 text-center">Reports</h1>

    <div class="overflow-auto mt-6 rounded-md w-full">
      <!-- Toggle + Graph + Project Buttons -->
      <div class="bg-[var(--blue)] w-full rounded p-6">
        <div class="flex flex-col lg:flex-row justify-between items-center gap-6 px-4 w-full">

          <!-- Toggle & Graph -->
          <div class="flex flex-col items-center justify-center text-white gap-4 w-full">
            <div class="flex items-center gap-2">
              <input type="checkbox" id="toggle" class="toggleCheckbox" v-model="isWeek" />
              <label for="toggle" class="toggleContainer">
                <div>Day</div>
                <div>Week</div>
              </label>
            </div>

            <div class="w-full flex justify-center my-8 items-center gap-4">
              <i class="fa-solid fa-arrow-left cursor-pointer" @click="prev"></i>

              <div class="flex flex-col justify-center items-center w-full max-w-[900px]">
                <p class="mb-5">{{ dateLabel }}</p>
                <!-- Wichtig: feste Höhe für Canvas; maintainAspectRatio:false im Chart -->
                <div class="w-full h-[400px] bg-white rounded shadow-md p-3">
                  <canvas ref="chartRef" class="w-full h-full"></canvas>
                </div>
              </div>

              <i class="fa-solid fa-arrow-right cursor-pointer" @click="next"></i>
            </div>
          </div>

          <!-- Project Buttons (derzeit statisch; kann mit namesOfAllProjects dynamisch werden) -->
          <div class="flex flex-col gap-4 text-white w-full lg:w-auto items-center">
            <h1 class="text-xl font-semibold text-center">Sort by Project</h1>
            <button v-for="p in namesOfAllProjects" :key="p.id ?? p.name"
              @click="toggleProject(p.id ? p : { id: p.id ?? p.name, name: p.name ?? p })"
              class="px-4 py-2 rounded transition" :class="selectedProject?.id === (p.id ?? p.name)
                ? 'bg-black text-white'
                : 'bg-white text-black hover:bg-gray-200'">
              {{ p.name ?? p }}
            </button>

            <button v-if="selectedProject" @click="toggleProject(selectedProject)"
              class="mt-2 px-4 py-2 rounded bg-white text-black hover:bg-gray-200 transition">
              Zurück zu allen Projekten
            </button>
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
            <button
              class="confirm-button bg-white text-black px-6 py-2 rounded hover:bg-gray-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
              :disabled="!canExportMonthly" @click="exportMonthlyCsv">
              Export to CSV
            </button>

          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped></style>
