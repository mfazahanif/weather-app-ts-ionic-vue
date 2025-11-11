
# Weather App (Vue + Ionic + TypeScript)

A simple weather forecast app built using Vue 3, Ionic Framework, and TypeScript. The app fetches real-time hourly temperature data for Jakarta from the Open-Meteo API. This repository was created to complement the second assignment for Mobile Device-Based Programming (PPB) Universitas Terbuka.




## Tech Stack

**Frontend:** Vue3 Composition API + TypeScript)

**UI Framework:** Ionic Vue3

**API:** https://api.open-meteo.com/v1/forecast?latitude=-6.2&longitude=106.8&hourly=temperature_2m

**Build Tool:** Vite

**Mobile Platform:** Capacitor Android

## Screenshots

![https://prnt.sc/YaOg1eROGT8w](https://prnt.sc/YaOg1eROGT8w)


## Installation

**Clone this repo**

```bash
git clone https://github.com/mfazahanif/weather-app-ts-ionic-vue.git
```

**Install dependency**
```bash
npm install
```

**Running app in browser**
```bash
ionic serve
```
Then open http://localhost:8100 in your browser

**Running app in emulator (Optional)**
```bash
ionic build
npx cap sync android
npx cap open android
```

Or if using CLI:
```bash
cd android
./gradlew assembleDebug
adb install -r app/build/outputs/apk/debug/app-debug.apk
```
## Features

- Displays hourly temperature in Jakarta using Open-Meteo API
- Built with modern stack: Vue 3 + Ionic + TypeScript
- Responsive UI that runs smoothly on browser and Android emulator
