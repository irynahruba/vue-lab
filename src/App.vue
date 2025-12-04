<template>
  <div id="app">
    <nav class="p-4 bg-gray-800 text-white">
      <router-link to="/" class="mr-4">Home</router-link>
      <router-link to="/contact" class="mr-4">Contact</router-link>
      <router-link to="/dating" class="mr-4">Dating App</router-link>
    </nav>
    <router-view />
  </div>
</template>

<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
}
</style>
