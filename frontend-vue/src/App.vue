<script setup>

// Импорты и реактивность
import { ref, onMounted } from "vue"
import * as url from "node:url"
import SiteItem from './components/SiteItem.vue'

const apiEndpoint = 'http://localhost:3000/api'
const sites = ref([]) // Это "реактивный" массив. Изменишь его - изменится экран
const urlInput = ref('') // Связан с инпутом через V-model

// Логика

const fetchSites = async () => {
  try {
    const response = await fetch(`${apiEndpoint}/sites`)
    sites.value = await response.json() // у ref-переменных данные лежат в .value
  } catch (e) {
    console.error("Ошибка загрузки", e)
  }
}

const addSite = async () => {
  if (!urlInput.value) return

  await fetch(`${apiEndpoint}/sites`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url: urlInput.value })
  })

  urlInput.value = '' // очищаем поле
  fetchSites() // Обновляем список
}

// Жизненный цикл
onMounted(() => {
  fetchSites()
  setInterval(fetchSites, 2000) // Начинаем опрос
})
</script>

<template>

  <div class="intro">
    <h1>Uptime Checker (Vue 3)</h1>
  </div>

  <div class='section'>
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">Sites list</h2>
      </div>
      <hr>

      <div class="form">
        <input
            type="text"
            class="form-input"
            placeholder="https://google.com"
            v-model="urlInput"
            @keyup.enter="addSite"
        >
        <button class="btn" @click="addSite">Check site</button>
      </div>

      <div class="list">
        <ul id="sites-list">
          <SiteItem
              v-for="site in sites"
              :key="site.id"
              :site="site"
          />
        </ul>
      </div>


    </div>
  </div>

</template>

<style scoped>
/* Scoped означает, что стили применятся ТОЛЬКО к этому компоненту */

/* Section */
.section {
  width: 1230px;
  min-height: 50vh;
  display: block;
  flex-direction: column;
  box-sizing: border-box;
  text-align: center;

  padding: 0;
  margin: 10px auto;

  background-color: #696969;

  border-radius: 20px;
}

.section-header {
  align-items: center;
  width: 100%;
  margin: 0 auto;
  padding: 0;
}

.section-title {
  font-size: 40px;
  color: #b3b2b2;
}


/* Container */
.container {
  width: 100%;
  padding: 15px 30px;
  margin: 0 auto;
}

.form {
  width: 70%;
  max-height: 38px;
  display: flex;
  justify-content: center;
  padding: 0;
  margin: 15px auto;
  gap: 15px;
}

/* Intro */

.intro {
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 1230px;
  height: 10vh;
  min-height: 100px;
  position: relative;

  border-radius: 20px;

  margin: 15px auto;


  background-color: #a3a3a3;
}


/* Button*/
.btn {
  font-size: 20px;
  display: inline-block;

  padding: 7px;

  border: 0;
  border-radius: 10px;

  background-color: #6bac3b;

  color: #efefef;

  cursor: pointer;

  transition: background-color .2s linear;
}

.btn:hover {
  background-color: green;
}

.form-input {
  width: 30%;
  padding: 5px;
  margin: 0;

  border-radius: 10px;
}

input {
  font-style: normal;
  font-size: 17px;
  border: 2px solid #6b6375;


  transition: border-color .2s linear;
}

input::placeholder {
  font-size: 15px;
}

input:focus {
  outline: 0;
  border-color: #6bac3b;
}

/* List */
.list {
  width: 100%;
  height: 70vh;
  overflow-y: auto;
  border: 3px solid #515151;
  border-radius: 10px;
  display: flex;
  justify-content: center;
}

#sites-list {
  width: 100%;
  padding: 15px;
}

.site-item {
  width: 100%;
  display: flex;
  justify-content: space-between;

  border: 2px solid #efefef;
  padding: 5px;
  margin: 0 auto 7px auto;
  border-radius: 10px;

}

.status-item {
  font-weight: 900;
}


  .container { padding: 20px; font-family: sans-serif; }
  .site-item { margin: 10px 0; padding: 10px; border-radius: 4px; border-left: 5px solid gray; list-style: none; }
  .status-online { border-left-color: #6bac3b; color: #6bac3b; }
  .status-offline {border-left-color: #ff4b4b; color: #ff4b4b; }
  .status-pending {border-left-color: #FF814B; color: #FF814B; }
</style>