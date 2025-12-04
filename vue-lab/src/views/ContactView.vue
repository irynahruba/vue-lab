<script setup lang="ts">

import UserCard from '@/components/UserCard.vue';
</script>

<template>
  <div class="contact-page">
    <h1>Contact page</h1>
    <p>This is our new contact page!</p>

    <UserCard username="Student_1" :isActive="true" />
    <UserCard username="Student_2" :isActive="false" />


    <!-- Розкоментуй наступний рядок, щоб побачити помилку TypeScript -->
    <UserCard username="Student_3" :isActive="123" />
  </div>
</template>

<style scoped>
.contact-page {
  padding: 20px;
}
</style>