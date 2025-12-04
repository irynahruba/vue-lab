<template>
  <!-- Головний Екран Входу/Реєстрації -->
  <div id="authScreen" class="screen">
    <!-- Верхня Червона Секція -->
    <div class="header-section">
      <span class="logo-icon">❤️</span>
      <div class="app-name">FATED</div>
    </div>

    <div class="content-section">
      <!-- Перемикач Вкладок -->
      <div class="tab-switch">
        <button
            id="tabLogin"
            :class="['tab-button', { active: activeForm === 'login' }]"
            @click="showForm('login')"
        >
          LOGIN
        </button>
        <button
            id="tabRegister"
            :class="['tab-button', { active: activeForm === 'register' }]"
            @click="showForm('register')"
        >
          REGISTER
        </button>
      </div>

      <div class="form-container">
        <!-- Форма входу -->
        <form
            id="loginForm"
            :class="['auth-form', { 'active-form': activeForm === 'login' }]"
            @submit.prevent="handleLogin"
        >
          <input
              type="text"
              placeholder="user name"
              class="input-field"
              v-model="loginData.username"
              required
          >
          <span v-if="loginErrors.username" class="error-text">{{ loginErrors.username }}</span>

          <input
              type="password"
              placeholder="password"
              class="input-field"
              v-model="loginData.password"
              required
          >
          <span v-if="loginErrors.password" class="error-text">{{ loginErrors.password }}</span>

          <a href="#" class="forgot-password-link">FORGOT PASSWORD?</a>

          <button type="submit" class="main-btn btn-red" style="margin-bottom: 15px;">
            LOGIN
          </button>

          <p class="secondary-link">
            DON'T HAVE AN ACCOUNT?
            <a href="#" @click.prevent="showForm('register')">REGISTER</a>
          </p>
        </form>

        <!-- Форма реєстрації -->
        <form
            id="registerForm"
            :class="['auth-form', { 'active-form': activeForm === 'register' }]"
            @submit.prevent="handleRegister"
        >
          <input
              type="text"
              placeholder="user name"
              class="input-field"
              v-model="registerData.username"
              required
          >
          <span v-if="registerErrors.username" class="error-text">{{ registerErrors.username }}</span>

          <input
              type="password"
              placeholder="password"
              class="input-field"
              v-model="registerData.password"
              required
          >
          <span v-if="registerErrors.password" class="error-text">{{ registerErrors.password }}</span>

          <input
              type="email"
              placeholder="email"
              class="input-field"
              v-model="registerData.email"
              required
          >
          <span v-if="registerErrors.email" class="error-text">{{ registerErrors.email }}</span>

          <a href="#" class="forgot-password-link">FORGOT PASSWORD?</a>

          <button type="submit" class="main-btn btn-red" style="margin-bottom: 15px;">
            REGISTER
          </button>

          <p class="secondary-link">
            ALREADY HAVE AN ACCOUNT?
            <a href="#" @click.prevent="showForm('login')">LOGIN</a>
          </p>
        </form>
      </div>

      <!-- Повідомлення про відправку -->
      <div id="messageBox" :style="messageBoxStyle">
        {{ messageText }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'

// Стан активного форми
const activeForm = ref<'login' | 'register'>('login')

// Дані для входу
const loginData = reactive({
  username: '',
  password: ''
})

// Помилки валідації для входу
const loginErrors = reactive({
  username: '',
  password: ''
})

// Дані для реєстрації
const registerData = reactive({
  username: '',
  password: '',
  email: ''
})

// Помилки валідації для реєстрації
const registerErrors = reactive({
  username: '',
  password: '',
  email: ''
})

// Повідомлення
const messageText = ref('')
const showMessage = ref(false)

// Стилі для повідомлення
const messageBoxStyle = computed(() => ({
  opacity: showMessage.value ? '1' : '0',
  transform: showMessage.value ? 'translate(-50%, 0)' : 'translate(-50%, 100px)'
}))

// Функція перемикання форм
const showForm = (formType: 'login' | 'register') => {
  console.log(`🔄 Перемикаю на форму: ${formType}`)
  activeForm.value = formType

  // Очистити помилки при перемиканні
  Object.keys(loginErrors).forEach(key => loginErrors[key] = '')
  Object.keys(registerErrors).forEach(key => registerErrors[key] = '')
}

// Валідація форми входу
const validateLogin = (): boolean => {
  console.log('🔍 Починаю валідацію форми входу...')

  let isValid = true

  // Очистити попередні помилки
  loginErrors.username = ''
  loginErrors.password = ''

  // Валідація імені користувача
  if (!loginData.username.trim()) {
    loginErrors.username = "Введіть ім'я користувача"
    isValid = false
    console.log('❌ Помилка: Не введено ім\'я користувача')
  } else if (loginData.username.length < 3) {
    loginErrors.username = "Мінімум 3 символи"
    isValid = false
    console.log('❌ Помилка: Ім\'я занадто коротке')
  }

  // Валідація пароля
  if (!loginData.password) {
    loginErrors.password = "Введіть пароль"
    isValid = false
    console.log('❌ Помилка: Не введено пароль')
  } else if (loginData.password.length < 6) {
    loginErrors.password = "Мінімум 6 символів"
    isValid = false
    console.log('❌ Помилка: Пароль занадто короткий')
  }

  if (isValid) {
    console.log('✅ Валідація форми входу пройдена успішно')
  }

  return isValid
}

// Валідація форми реєстрації
const validateRegister = (): boolean => {
  console.log('🔍 Починаю валідацію форми реєстрації...')

  let isValid = true

  // Очистити попередні помилки
  Object.keys(registerErrors).forEach(key => registerErrors[key] = '')

  // Валідація імені користувача
  if (!registerData.username.trim()) {
    registerErrors.username = "Введіть ім'я користувача"
    isValid = false
    console.log('❌ Помилка: Не введено ім\'я користувача')
  } else if (registerData.username.length < 3) {
    registerErrors.username = "Мінімум 3 символи"
    isValid = false
    console.log('❌ Помилка: Ім\'я занадто коротке')
  }

  // Валідація пароля
  if (!registerData.password) {
    registerErrors.password = "Введіть пароль"
    isValid = false
    console.log('❌ Помилка: Не введено пароль')
  } else if (registerData.password.length < 6) {
    registerErrors.password = "Мінімум 6 символів"
    isValid = false
    console.log('❌ Помилка: Пароль занадто короткий')
  }

  // Валідація email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!registerData.email) {
    registerErrors.email = "Введіть email"
    isValid = false
    console.log('❌ Помилка: Не введено email')
  } else if (!emailRegex.test(registerData.email)) {
    registerErrors.email = "Невірний формат email"
    isValid = false
    console.log('❌ Помилка: Невірний формат email')
  }

  if (isValid) {
    console.log('✅ Валідація форми реєстрації пройдена успішно')
  }

  return isValid
}

// Функція показу повідомлення
const showMessageFunc = (text: string) => {
  console.log(`💬 Показую повідомлення: "${text}"`)
  messageText.value = text
  showMessage.value = true

  setTimeout(() => {
    console.log('📤 Ховаю повідомлення')
    showMessage.value = false
  }, 3000)
}

// Обробка входу
const handleLogin = () => {
  console.log('=== FATED Dating: Обробка входу ===')
  console.log('📝 Вхідні дані:', { ...loginData })

  if (validateLogin()) {
    console.log('✅ Вхід успішний!')
    console.log('👤 Ім\'я користувача:', loginData.username)
    console.log('🔑 Довжина пароля:', loginData.password.length, 'символів')
    console.log('⏰ Час входу:', new Date().toLocaleTimeString())

    showMessageFunc('Успішний вхід!')

    // Тут буде ваша логіка авторизації
    // Наприклад: router.push('/profile')
  } else {
    console.log('❌ Помилки при валідації:')
    console.log('Помилки:', { ...loginErrors })
  }

  console.log('===================================')
}

// Обробка реєстрації
const handleRegister = () => {
  console.log('=== FATED Dating: Обробка реєстрації ===')
  console.log('📝 Вхідні дані:', { ...registerData })

  if (validateRegister()) {
    console.log('✅ Реєстрація успішна!')
    console.log('👤 Нове ім\'я:', registerData.username)
    console.log('📧 Email:', registerData.email)
    console.log('🔑 Довжина пароля:', registerData.password.length, 'символів')
    console.log('📅 Дата реєстрації:', new Date().toLocaleDateString())

    showMessageFunc('Успішна реєстрація!')

    // Тут буде ваша логіка реєстрації
    // Наприклад: sendToServer(registerData)

    // Автоматично переключаємо на форму входу
    setTimeout(() => {
      console.log('🔄 Автоматичне перемикання на форму входу')
      showForm('login')
    }, 2000)
  } else {
    console.log('❌ Помилки при валідації:')
    console.log('Помилки:', { ...registerErrors })
  }

  console.log('=======================================')
}

// При завантаженні компонента
onMounted(() => {
  console.log('🚀 Компонент DatingApp завантажено')
  console.log('🌐 Поточна активна форма:', activeForm.value)
})
</script>

<style scoped>
/* Всі ваші стилі з HTML, але адаптовані для Vue */

/* Скидання стилів та базові налаштування */
body, html {
  margin: 0;
  padding: 0;
  height: 100%;
  font-family: 'Inter', sans-serif;
  background-color: #f0f0f0;
  overflow-x: hidden;
}

.screen {
  height: 100vh;
  width: 100%;
  max-width: 450px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  position: relative;
  box-shadow: 0 0 20px rgba(0,0,0,0.1);
  background: white;
}

#authScreen {
  opacity: 1;
}

.header-section {
  background-color: #FF4B65;
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 35vh;
  padding-top: 5vh;
  box-sizing: border-box;
}

.logo-icon {
  font-size: 6rem;
  margin-bottom: 5px;
  line-height: 1;
  filter: drop-shadow(0 4px 5px rgba(0,0,0,0.1));
}

.app-name {
  font-size: 2rem;
  font-weight: 800;
  letter-spacing: 5px;
  margin-top: 10px;
}

.content-section {
  background-color: #fff;
  flex-grow: 1;
  width: 100%;
  border-top-left-radius: 40px;
  border-top-right-radius: 40px;
  transform: translateY(-20px);
  padding: 20px;
  box-sizing: border-box;
  box-shadow: 0 -10px 20px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.tab-switch {
  display: flex;
  width: 100%;
  max-width: 300px;
  background-color: #f0f0f0;
  border-radius: 20px;
  padding: 4px;
  margin-bottom: 25px;
}

.tab-button {
  flex-grow: 1;
  padding: 10px 15px;
  border-radius: 16px;
  font-weight: 600;
  font-size: 0.9rem;
  color: #888;
  cursor: pointer;
  text-align: center;
  transition: all 0.2s ease-in-out;
  border: none;
  background: none;
}

.tab-button.active {
  background-color: #FF4B65;
  color: #fff;
  box-shadow: 0 4px 8px rgba(255, 75, 101, 0.3);
}

.form-container {
  width: 100%;
  max-width: 300px;
  position: relative;
  min-height: 340px;
}

.input-field {
  width: 100%;
  padding: 14px 18px;
  margin-bottom: 5px; /* Зменшив для місця під помилки */
  border: 1px solid #ddd;
  border-radius: 10px;
  box-sizing: border-box;
  font-size: 1rem;
  transition: border-color 0.2s;
}

.input-field:focus {
  outline: none;
  border-color: #FF4B65;
}

/* Стилі для помилок валідації */
.error-text {
  color: #ff4444;
  font-size: 0.75rem;
  margin-bottom: 10px;
  display: block;
  text-align: left;
  padding-left: 5px;
}

.main-btn {
  width: 100%;
  padding: 14px 0;
  border-radius: 30px;
  border: none;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  text-align: center;
}

.btn-red {
  background-color: #FF4B65;
  color: #fff;
  box-shadow: 0 5px 15px rgba(255, 75, 101, 0.4);
  margin-top: 10px;
}

.btn-red:active {
  transform: scale(0.98);
}

.forgot-password-link {
  display: block;
  text-align: right;
  font-size: 0.85rem;
  color: #888;
  text-decoration: none;
  font-weight: 400;
  margin-top: -5px;
  margin-bottom: 20px;
  transition: opacity 0.2s;
}

.secondary-link {
  display: block;
  text-align: center;
  color: #888;
  margin-top: 30px;
  font-weight: 400;
  line-height: 1.5;
  font-size: 0.85rem;
}

.secondary-link a {
  color: #FF4B65;
  font-weight: 600;
  text-decoration: none;
}

.auth-form {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  max-width: 300px;
  transition: opacity 0.3s ease-in-out;
  opacity: 0;
  pointer-events: none;
  height: 100%;
}

.auth-form.active-form {
  opacity: 1;
  pointer-events: auto;
  position: relative;
}

#messageBox {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translate(-50%, 100px);
  background-color: #4CAF50;
  color: white;
  padding: 10px 20px;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.2);
  transition: transform 0.3s ease-in-out, opacity 0.3s ease-in-out;
  opacity: 0;
  z-index: 1000;
  max-width: 80%;
  text-align: center;
}
</style>