<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'

interface WeatherData {
    time: string[]
    temperature_2m: number[]
}

const weatherData = ref<WeatherData | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)

watch(weatherData, (val) => {
  console.log("WeatherData changed:", val);
});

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
                <ion-item v-for="(time, index) in weatherData.time" :key="time">
                    <ion-label>
                        <h3>{{ new Date(time).toLocaleString() }}</h3>
                        <p>Temperature: {{ weatherData.temperature_2m[index] }} °C</p>
                    </ion-label>
                </ion-item>
            </ion-list>
        </div>
        <div v-else>
            <p>Tidak ada data cuaca ditemukan.</p>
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
ion-spinner {
    display: block;
    margin: 20px auto;
}

h2 {
    text-align: center;
    margin-bottom: 20px;
}
</style>
