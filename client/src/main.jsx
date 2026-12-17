// Точка входа React-приложения: подключаем React, стили и главный компонент.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './App.css'; // Общие стили сайта.
import App from './App.jsx'; // Главная страница со всеми разделами.

// Находим элемент root в index.html и отображаем внутри него приложение.
createRoot(document.getElementById('root')).render(
    <StrictMode>
        <App />
    </StrictMode>,
);
