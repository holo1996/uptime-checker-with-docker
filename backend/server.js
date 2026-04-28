const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors()); //разрешаем фронтенду делать запросы к бэку
app.use(express.json());

let db;

app.get('/', (req, res) => {
  res.send('Backend is working!');
});




//Функция для проверки сайта
async function checkSiteStatus(id, url) {
  try {
    console.log(`Проверяем: ${url}`);
    //Делаем запрос к сайту. Если статус 200-299, всё окей
    const response = await axios.get(url, {timeout: 5000 });
    const newStatus = response.status === 200 ? 'online' : 'offline';

    //Обновляем статус в БД
    await db.execute('UPDATE sites SET status = ? WHERE id = ?', [newStatus, id]);
    console.log(`Результат для ${url}: ${newStatus}`);
  } catch (error) {
    await db.execute('UPDATE sites SET status = ? WHERE id = ?', ['offline', id]);
    console.log(`Сайт ${url} недоступен: ${error.message}`);
  }
}



//Асинхронное подключение к БД
async function initDB() {
  try {
    db = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });

  //Создаем таблицу, если её нет
  await db.execute(`
    CREATE TABLE IF NOT EXISTS sites (
        id INT AUTO_INCREMENT PRIMARY KEY,
        url VARCHAR(255) NOT NULL,
        status VARCHAR(50) DEFAULT 'pending'
    )
  `);
  console.log("MySQL Connected & Table Ready");
} catch (error) {
    console.error("ОШИБКА ПОДКЛЮЧЕНИЯ К БД:", error.message);
  }
}

app.get('/api/sites', async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM sites ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
})

//Ендпоинт для добавления сайта
app.post('/api/sites', async (req, res) => {
  try {
    const { url } = req.body;
    const [ result ] = await db.execute('INSERT INTO sites (url) VALUES (?)', [url]);
    const newId = result.insertId;

    checkSiteStatus(newId, url);

    res.json({id: newId, url, status: 'pending' });
  } catch (err) {
    console.error("Ошибка пот добавлении:", err.message);
    res.status(500).json({error:"Ошибка сервера" });
  }

});

app.listen(3000, () => {
  initDB(); // Инициализируем БД при старте
  console.log('Backend running on http://localhost:3000');
});