// Верхняя часть сайта: название приюта и ссылки на его разделы.
function Header() {
    return (
        <header className="header">
            <div className="logo">🐾 Добрые лапы</div>

            {/* href с символом # перемещает пользователя к элементу с соответствующим id. */}
            <nav>
                <a href="#home">Главная</a>
                <a href="#about">О приюте</a>
                <a href="#animals">Наши животные</a>
                <a href="#news">Новости</a>
                <a href="#contact">Контакты</a>
            </nav>
        </header>
    );
}

export default Header;
