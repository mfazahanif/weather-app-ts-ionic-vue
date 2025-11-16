<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

interface WeatherData {
    time: string[]
    temperature_2m: number[]
}

const weatherData = ref<WeatherData | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)

// Pagination states
const currentPage = ref(1)
const pageSize = 10  // tampil 10 row per halaman

// Konversi UTC ke GMT+7
const toGMT7 = (utcString: string) => {
    const date = new Date(utcString);
    const gmt7 = new Date(date.getTime() + 7 * 60 * 60 * 1000);
    return gmt7.toLocaleString("id-ID", {
        weekday: "long",
        hour: "2-digit",
        minute: "2-digit",
        day: "2-digit",
        month: "long"
    });
};

// Data untuk halaman saat ini
const paginatedWeather = computed(() => {
    if (!weatherData.value) return []
    const start = (currentPage.value - 1) * pageSize
    const end = start + pageSize
    return weatherData.value.time.slice(start, end).map((t, idx) => ({
        time: t,
        temperature: weatherData.value!.temperature_2m[start + idx]
    }))
})

// Hitung total halaman
const totalPages = computed(() => {
    if (!weatherData.value) return 0
    return Math.ceil(weatherData.value.time.length / pageSize)
})

// Functions for navigation
const goToPage = (page: number) => {
  if (page < 1 || page > totalPages.value) return
  currentPage.value = page
}

const goFirst = () => goToPage(1)
const goLast = () => goToPage(totalPages.value)
const goNext = () => goToPage(currentPage.value + 1)
const goPrev = () => goToPage(currentPage.value - 1)

const fetchWeatherData = async () => {
    try {
        const response = await fetch(
            'https://api.open-meteo.com/v1/forecast?latitude=-6.2&longitude=106.8&hourly=temperature_2m'
        )
        if (!response.ok) {
            throw new Error('Failed to fetch weather data')
        }

        const data = await response.json()
        console.log('Data API:', data)

        weatherData.value = data.hourly

    } catch (err: any) {
        error.value = err.message || 'An unknown error occurred'
    } finally {
        loading.value = false
    }
}

onMounted(fetchWeatherData)
</script>


<template>
    <div class="weather-container">
        <h2>Cuaca Jakarta</h2>

        <div v-if="loading">
            <ion-spinner name="crescent"></ion-spinner>
            <p>Loading weather data...</p>
        </div>

        <div v-else-if="error">
            <ion-icon name="alert-circle-outline"></ion-icon>
            <p>{{ error }}</p>
        </div>

        <div v-else-if="weatherData">
            <ion-list>
                <ion-item v-for="(item, index) in paginatedWeather" :key="index">
                    <ion-label>
                        <h3>{{ toGMT7(item.time) }}</h3>
                        <p>Temperature: {{ item.temperature }} °C</p>
                    </ion-label>
                </ion-item>
            </ion-list>

            <!-- FULL PAGINATION CONTROL -->
            <div class="pagination">

                <ion-button @click="goFirst" :disabled="currentPage === 1">First</ion-button>
                <ion-button @click="goPrev" :disabled="currentPage === 1">Prev</ion-button>

                <span>Page {{ currentPage }} / {{ totalPages }}</span>

                <ion-button @click="goNext" :disabled="currentPage === totalPages">Next</ion-button>
                <ion-button @click="goLast" :disabled="currentPage === totalPages">Last</ion-button>
            </div>

            <!-- Go to page via input -->
            <div class="goto-page">
                <input type="number" min="1" :max="totalPages" v-model.number="currentPage" />
                <span>/ {{ totalPages }} pages</span>
            </div>

        </div>
    </div>
</template>

<style scoped>
.weather-container {
    max-width: 600px;
    margin: 0 auto;
    padding: 20px;
    max-height: calc(100vh - 120px);
    overflow-y: auto;
    padding-bottom: 1rem;
}
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 20px;
}

.goto-page {
  margin-top: 12px;
  display: flex;
  justify-content: center;
  gap: 8px;
}

.goto-page input {
  width: 60px;
  padding: 6px;
  border-radius: 6px;
  border: 1px solid #ccc;
}
</style>