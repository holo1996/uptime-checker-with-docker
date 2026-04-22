import './style.css'
import { UptimeApp } from './UptimeApp.js'

document.querySelector('#app').innerHTML = `
  <div class="intro">
    <h1>Uptime Checker</h1>
  </div>

  <div class="section">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">Sites list</h2>
      </div>
      <hr>
      <div class="form">
        <input type="text" class="form-input" id="url-input" placeholder="https://google.com">
        <button class="btn" id="add-btn">Check site</button>
      </div>
      
      <div class="list">
        <ul id="sites-list"></ul>    
      </div>
      
    
    </div>
  </div>
`;

//Инициализируем наше приложение (Создаем экземпляр класса)
const app = new UptimeApp('http://localhost:3000/api');

//Вешаем событие
document.querySelector('#add-btn').addEventListener('click', () => {
  const input = document.querySelector('#url-input');
  if (input.value) {
    app.addSite(input.value); //Вызов метода класса
    input.value = '';
  }
});