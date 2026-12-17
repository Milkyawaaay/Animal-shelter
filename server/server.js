// Подключаем библиотеки, которые нужны серверу.
require('dotenv').config();
const express = require('express');       // Создаёт сервер и обрабатывает HTTP-запросы.
const path = require('path');             // Помогает правильно составлять пути к файлам.
const cors = require('cors');             // Разрешает запросы от React-приложения с другого порта.
const fs = require('fs');                 // Читает и записывает JSON-файлы.
const session = require('express-session'); // Хранит состояние входа администратора между запросами.

// Полные пути к файлам, в которых хранятся данные проекта.
const animalsFile = path.join(__dirname, 'data', 'animals.json');
const newsFile = path.join(__dirname, 'data', 'news.json');
const messagesFile = path.join(__dirname, 'data', 'messages.json');

// Создаём приложение Express и задаём порт сервера.
const app = express();
const PORT = 3000;

// Демонстрационный пароль администратора.
// Для реального размещения сайта пароль следует вынести в переменные окружения.
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

// Подключаем обработчики входящих запросов.
app.use(cors()); // Разрешаем браузеру обращаться к API с адреса React.
app.use(express.json()); // Позволяем принимать данные в формате JSON.
app.use(express.urlencoded({ extended: true })); // Позволяем читать данные, отправленные HTML-формами.

// Настраиваем сессии: сервер запоминает, что администратор вошёл в систему.
app.use(session({
    secret: process.env.SESSION_SECRET, // Ключ подписи cookie; в реальном проекте хранить отдельно.
    resave: false,              // Не сохранять сессию повторно, если она не менялась.
    saveUninitialized: false   // Не создавать пустую сессию до появления данных.
}));

// Указываем, что серверные HTML-страницы будут формироваться шаблонизатором EJS.
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// GET /api/animals: React запрашивает список животных для каталога.
app.get('/api/animals', (req, res) => {
    const animals = JSON.parse(fs.readFileSync(animalsFile, 'utf8')); // Читаем JSON и превращаем его в массив объектов.
    res.json(animals); // Отправляем массив клиенту в формате JSON.
});

// GET /api/news: React запрашивает новости приюта.
app.get('/api/news', (req, res) => {
    const news = JSON.parse(fs.readFileSync(newsFile, 'utf8'));
    res.json(news);
});

// POST /api/contact: принимает заполненную посетителем форму обратной связи.
app.post('/api/contact', (req, res) => {
    // req.body содержит поля, которые пришли от формы.
    const { name, email, message } = req.body;

    // Не принимаем сообщение, если хотя бы одно обязательное поле пустое.
    if (!name || !email || !message) {
        return res.status(400).json({ error: 'Заполните все поля' });
    }

    // Загружаем уже сохранённые сообщения, чтобы не потерять старые записи.
    const messages = JSON.parse(fs.readFileSync(messagesFile, 'utf8'));

    // Добавляем новое сообщение в массив.
    messages.push({
        id: Date.now(), // Используем текущее время как простой уникальный идентификатор.
        name,
        email,
        message,
        date: new Date().toLocaleString('ru-RU') // Записываем дату и время отправки.
    });

    // Сохраняем весь массив обратно в файл с удобными отступами.
    fs.writeFileSync(messagesFile, JSON.stringify(messages, null, 2));

    res.json({ success: true }); // Сообщаем клиенту, что сообщение принято.
});

// GET /admin: показывает административную панель только после авторизации.
app.get('/admin', (req, res) => {
    if (!req.session.admin) { // Проверяем отметку об успешном входе в сессии.
        return res.redirect('/admin/login'); // Если входа не было — отправляем на страницу авторизации.
    }

    // Читаем все данные, которые нужно показать в админ-панели.
    const messages = JSON.parse(fs.readFileSync(messagesFile, 'utf8'));
    const animals = JSON.parse(fs.readFileSync(animalsFile, 'utf8'));
    const news = JSON.parse(fs.readFileSync(newsFile, 'utf8'));

    // Передаём данные в шаблон admin.ejs. EJS подставит их в HTML.
    res.render('admin', {
        messages,
        animals,
        news
    });
});

// GET /admin/login: отображает страницу входа.
app.get('/admin/login', (req, res) => {
    res.render('login', { error: null }); // При первом открытии ошибки нет.
});

// POST /admin/login: проверяет пароль, отправленный формой входа.
app.post('/admin/login', (req, res) => {
    if (req.body.password === ADMIN_PASSWORD) { // Сравниваем введённый пароль с заданным.
        req.session.admin = true; // Запоминаем в сессии, что администратор вошёл.
        return res.redirect('/admin');
    }

    // Если пароль неправильный, снова показываем страницу с сообщением об ошибке.
    res.render('login', { error: 'Неверный пароль!' });
});

// GET /admin/logout: завершает сессию администратора.
app.get('/admin/logout', (req, res) => {
    req.session.destroy(() => { // Удаляем данные текущей сессии.
        res.redirect('/admin/login');
    });
});

// POST /admin/animals/add: добавляет нового питомца из формы админ-панели.
app.post('/admin/animals/add', (req, res) => {
    if (!req.session.admin) {
        return res.redirect('/admin/login');
    }

    const animals = JSON.parse(fs.readFileSync(animalsFile, 'utf8'));

    // Создаём объект животного из значений полей формы.
    animals.push({
        id: Date.now(),
        name: req.body.name,
        type: req.body.type,
        age: req.body.age,
        description: req.body.description,
        image: req.body.image
    });

    fs.writeFileSync(animalsFile, JSON.stringify(animals, null, 2)); // Сохраняем изменения.
    res.redirect('/admin'); // Возвращаем администратора к обновлённому списку.
});

// POST /admin/animals/delete/:id: удаляет животное с указанным идентификатором.
app.post('/admin/animals/delete/:id', (req, res) => {
    if (!req.session.admin) {
        return res.redirect('/admin/login');
    }

    let animals = JSON.parse(fs.readFileSync(animalsFile, 'utf8'));
    // filter оставляет только тех животных, ID которых не совпадает с переданным.
    animals = animals.filter(animal => animal.id != req.params.id);

    fs.writeFileSync(animalsFile, JSON.stringify(animals, null, 2));
    res.redirect('/admin');
});

// POST /admin/news/add: создаёт новость на основе формы администратора.
app.post('/admin/news/add', (req, res) => {
    if (!req.session.admin) {
        return res.redirect('/admin/login');
    }

    const news = JSON.parse(fs.readFileSync(newsFile, 'utf8'));

    news.push({
        id: Date.now(),
        title: req.body.title,
        date: new Date().toLocaleDateString('ru-RU'),
        text: req.body.text
    });

    fs.writeFileSync(newsFile, JSON.stringify(news, null, 2));
    res.redirect('/admin');
});

// POST /admin/news/delete/:id: удаляет новость по её ID.
app.post('/admin/news/delete/:id', (req, res) => {
    if (!req.session.admin) {
        return res.redirect('/admin/login');
    }

    let news = JSON.parse(fs.readFileSync(newsFile, 'utf8'));
    news = news.filter(item => item.id != req.params.id);

    fs.writeFileSync(newsFile, JSON.stringify(news, null, 2));
    res.redirect('/admin');
});

// POST /admin/messages/delete/:id: удаляет выбранное сообщение посетителя.
app.post('/admin/messages/delete/:id', (req, res) => {
    if (!req.session.admin) {
        return res.redirect('/admin/login');
    }

    let messages = JSON.parse(fs.readFileSync(messagesFile, 'utf8'));
    messages = messages.filter(message => message.id != req.params.id);

    fs.writeFileSync(messagesFile, JSON.stringify(messages, null, 2));
    res.redirect('/admin');
});

// Запускаем сервер и выводим адрес в терминал.
app.listen(PORT, () => {
    console.log(`Сервер запущен: http://localhost:${PORT}`);
});
