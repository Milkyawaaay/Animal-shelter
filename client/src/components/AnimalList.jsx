import { useEffect, useState } from 'react';
import axios from 'axios';

function AnimalList() {
    // animals хранит список питомцев, полученный с сервера.
    const [animals, setAnimals] = useState([]);

    // filter хранит выбранный режим фильтра: все животные, собаки или кошки.
    const [filter, setFilter] = useState('Все');

    // useEffect выполняется после появления компонента на странице.
    // Запрашиваем список животных у серверного API один раз при загрузке.
    useEffect(() => {
        axios.get('http://localhost:3000/api/animals')
            .then(response => setAnimals(response.data)) // Записываем полученные данные в состояние.
            .catch(error => console.log(error)); // Выводим ошибку, если сервер недоступен.
    }, []); // Пустой массив означает, что эффект запускается при первой загрузке.

    // Формируем список для отображения в зависимости от выбранного фильтра.
    const filteredAnimals = filter === 'Все'
        ? animals
        : animals.filter(animal => animal.type === filter);

    return (
        <section id="animals" className="animals">
            <h2>Наши питомцы</h2>

            {/* Кнопки меняют значение filter и тем самым обновляют список. */}
            <div className="filters">
                <button onClick={() => setFilter('Все')}>Все</button>
                <button onClick={() => setFilter('Собака')}>Собаки</button>
                <button onClick={() => setFilter('Кошка')}>Кошки</button>
            </div>

            <div className="animal-list">
                {/* map создаёт карточку для каждого животного из отфильтрованного массива. */}
                {filteredAnimals.map(animal => (
                    <div className="animal-card" key={animal.id}>
                        <img src={animal.image} alt={animal.name} />
                        <h3>{animal.name}</h3>
                        <p>{animal.type} · {animal.age}</p>
                        <p>{animal.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default AnimalList;
