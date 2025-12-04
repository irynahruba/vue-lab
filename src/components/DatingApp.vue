<template>
  <div class="min-h-screen bg-gradient-to-br from-pink-50 to-purple-100 p-4 md:p-8">
    <div class="max-w-6xl mx-auto">
      <!-- Заголовок -->
      <div class="text-center mb-10">
        <h1 class="text-4xl font-bold text-gray-800 mb-4">💖 Dating Application</h1>
        <p class="text-gray-600 text-lg">Знайдіть свою другу половинку!</p>
      </div>

      <!-- Профіль користувача -->
      <div class="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
        <div class="md:flex">
          <!-- Фото -->
          <div class="md:w-2/5">
            <img 
              src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=500&fit=crop"
              alt="Profile"
              class="w-full h-64 md:h-full object-cover"
            />
          </div>
          
          <!-- Інформація -->
          <div class="md:w-3/5 p-6 md:p-8">
            <div class="flex justify-between items-start mb-4">
              <div>
                <h2 class="text-2xl font-bold text-gray-800">Анна, 24</h2>
                <p class="text-gray-500">Київ • 5 км від вас</p>
              </div>
              <div class="flex space-x-2">
                <button class="w-12 h-12 rounded-full bg-red-100 text-red-500 flex items-center justify-center hover:bg-red-200">
                  <span class="text-2xl">✕</span>
                </button>
                <button class="w-12 h-12 rounded-full bg-green-100 text-green-500 flex items-center justify-center hover:bg-green-200">
                  <span class="text-2xl">♥</span>
                </button>
              </div>
            </div>
            
            <p class="text-gray-700 mb-6">
              Люблю подорожі, книги та каву. Шукаю цікавих співрозмовників. 
              Займаюся фотографією та танцями.
            </p>
            
            <!-- Інтереси -->
            <div class="mb-6">
              <h3 class="font-semibold text-gray-800 mb-2">Інтереси:</h3>
              <div class="flex flex-wrap gap-2">
                <span class="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">Подорожі</span>
                <span class="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">Книги</span>
                <span class="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">Кава</span>
                <span class="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">Фотографія</span>
                <span class="px-3 py-1 bg-pink-100 text-pink-800 rounded-full text-sm">Танці</span>
              </div>
            </div>
            
            <!-- Статистика -->
            <div class="grid grid-cols-3 gap-4 text-center">
              <div class="p-3 bg-gray-50 rounded-lg">
                <div class="text-xl font-bold text-gray-800">150</div>
                <div class="text-sm text-gray-500">Друзів</div>
              </div>
              <div class="p-3 bg-gray-50 rounded-lg">
                <div class="text-xl font-bold text-gray-800">42</div>
                <div class="text-sm text-gray-500">Подорожі</div>
              </div>
              <div class="p-3 bg-gray-50 rounded-lg">
                <div class="text-xl font-bold text-gray-800">97%</div>
                <div class="text-sm text-gray-500">Співпадіння</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Дії -->
      <div class="flex justify-center space-x-6">
        <button class="px-8 py-3 bg-gray-800 text-white rounded-full font-semibold hover:bg-gray-900 transition-colors">
          Повідомити про порушення
        </button>
        <button class="px-8 py-3 bg-pink-600 text-white rounded-full font-semibold hover:bg-pink-700 transition-colors">
          Написати повідомлення
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// Логіка додатку знайомств
const liked = ref(false)
const rejected = ref(false)

const likeProfile = () => {
  liked.value = true
  // Тут може бути запит до API
}

const rejectProfile = () => {
  rejected.value = true
  // Тут може бути запит до API
}
</script>
