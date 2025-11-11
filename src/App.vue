<script setup lang="ts">
import WeatherView from './components/WeatherView.vue'
</script>

<template>
  <ion-app>
    <ion-page>
      <ion-header>
        <ion-toolbar color="primary">
          <ion-title>Weather Apps</ion-title>
        </ion-toolbar>
      </ion-header>
      <WeatherView />
    </ion-page>
  </ion-app>
</template>