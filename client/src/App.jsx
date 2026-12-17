// Главный компонент собирает все части сайта в одну страницу.
import Header from './components/Header'; // Шапка и навигация.
import About from './components/About'; // Информация о приюте.
import AnimalList from './components/AnimalList'; // Каталог питомцев и фильтр.
import News from './components/News'; // Новости приюта.
import Contact from './components/Contact'; // Форма обратной связи.
import Footer from './components/Footer'; // Нижняя часть сайта.
import Weather from './components/Weather'; // Погода из внешнего сервиса.

function App() {
    return (
        <>
            <Header />

            <main>
                {/* Приветственный блок с переходом к каталогу животных. */}
                <section id="home" className="hero">
                    <h1>Найди своего верного друга!</h1>
                    <p>Подарите бездомному животному заботу и любящий дом.</p>
                    <a href="#animals">Посмотреть питомцев</a>
                </section>

                {/* Основные разделы главной страницы. */}
                <About />
                <AnimalList />
                <News />
                <Weather />
                <Contact />
            </main>

            <Footer />
        </>
    );
}

export default App;
