// Нижняя часть сайта с повторной навигацией и информацией о приюте.
function Footer() {
    return (
        <footer className="footer">
            <h3>🐾 Добрые лапы</h3>

            {/* Ссылки ведут к разделам по их id на этой же странице. */}
            <nav>
                <a href="#home">Главная</a>
                <a href="#about">О приюте</a>
                <a href="#animals">Наши животные</a>
                <a href="#news">Новости</a>
                <a href="#contact">Контакты</a>
            </nav>

            <p>© 2026 Приют «Добрые лапы»</p>
            <p>Помогаем животным найти любящий дом 🐾</p>
        </footer>
    );
}

export default Footer;
