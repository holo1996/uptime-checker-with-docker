export class UptimeApp {
  constructor(apiEndpoint) {
    this.apiEndpoint = apiEndpoint;
    this.sites = [];
    this.init(); //Вызываем загрузку данных при создании экземпляра
    this.startPolling();
  }

  // update info every 2sec
  startPolling() {
    setInterval( () => {
      this.init();
    }, 2000);
  }

  //1. Получение данных из БД (GET)
  async init() {
    try {
      // fetch делает запрос и возвращает Promise. await ставит функцию на паузу до ответа
      const response = await fetch(`${this.apiEndpoint}/sites`);
      if (!response.ok) throw new Error('Ошибка сети');

      //response.json() тоже асинхронный процесс (парсинг ответа)
      this.sites = await response.json();
      this.render();
    } catch (error) {
      console.error("Ошибка загрузки данных:", error);
    }
  }

  //2. Отправка нового сайта в БД (POST)
  async addSite(url) {
    try {
      const response = await fetch(`${this.apiEndpoint}/sites`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }, //Говорим серверу, что шлём JSON
        body: JSON.stringify({ url: url }) //Превращаем объект в строку
      });

      if (response.ok) {
        await this.init();
      }

      // const newSite = await response.json(); //Ждём ответ с ID из базы
      // this.sites.push(newSite); // Добавляем в локальный массив
      // // this.render(); //Перерисовываем интерфейс
      // const list = document.querySelector('#sites-list');
      // if (list) {
      //   const html = this.createSiteTemplate(newSite);
      //   list.insertAdjacentHTML('beforeend', html);
      // }
    } catch (error) {
      console.error("Ошибка добавления сайта:", error);
    }
  }

  render() {
    const list = document.querySelector('#sites-list');
    if (!list) return;

    list.innerHTML = this.sites.map(site => `
      <li class="site-item status-${site.status}">
        <span class="item url">${site.url}</span>
        <span class="item status-badge">${site.status.toUpperCase()} <span class="status-item status-${site.status}">•</span></span>
      </li>
    `).join('');
  }


  // createSiteTemplate(site) {
  //   return `
  //     <li class="site-item status-${site.status}" id="site-${site.id}">
  //       <span>${site.url}</span> - <strong>${site.status}</strong>
  //     </li>
  //   `;
  // }

  // render() {
  //   const list = document.querySelector('#sites-list');
  //   if (!list) return;
  //
  //   list.innerHTML = this.sites.map(site => this.createSiteTemplate(site)).join('');
  // }
}
