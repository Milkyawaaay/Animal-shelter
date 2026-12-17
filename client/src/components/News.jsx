import { useEffect, useState } from 'react';
import axios from 'axios';

function News() {
    // Состояние news хранит массив новостей с сервера.
    const [news, setNews] = useState([]);

    // При первой загрузке компонента запрашиваем новости из API.
    useEffect(() => {
        axios.get('http://localhost:3000/api/news')
            .then(response => setNews(response.data)) // Обновляем состояние полученными новостями.
            .catch(error => console.log(error)); // Показываем ошибку в консоли браузера.
    }, []);

    return (
        <section id="news" className="news">
            <h2>Новости приюта</h2>

            <div className="news-list">
                {/* Для каждой новости создаём отдельную карточку. */}
                {news.map(item => (
                    <div className="news-card" key={item.id}>
                        <h3>{item.title}</h3>
                        <small>{item.date}</small>
                        <p>{item.text}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default News;
