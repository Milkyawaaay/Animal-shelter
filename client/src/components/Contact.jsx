import axios from 'axios';

function Contact() {
    // Функция вызывается при отправке формы обратной связи.
    const handleSubmit = async (event) => {
        event.preventDefault(); // Не даём браузеру перезагрузить страницу стандартным способом.

        const form = event.target; // Получаем саму HTML-форму.

        // Собираем значения полей формы в один объект.
        const data = {
            name: form.name.value,
            email: form.email.value,
            message: form.message.value
        };

        try {
            // POST отправляет данные на сервер, где они сохраняются в messages.json.
            await axios.post('http://localhost:3000/api/contact', data);
            alert('Спасибо! Ваше сообщение отправлено.');
            form.reset(); // Очищаем поля после успешной отправки.
        } catch (error) {
            // Если сервер недоступен или вернул ошибку, показываем уведомление.
            alert('Не удалось отправить сообщение.');
        }
    };

    return (
        <section id="contact" className="contact">
            <h2>Связаться с нами</h2>

            {/* onSubmit связывает отправку формы с функцией handleSubmit. */}
            <form onSubmit={handleSubmit}>
                <input name="name" type="text" placeholder="Ваше имя" required />
                <input name="email" type="email" placeholder="Ваш email" required />
                <textarea name="message" placeholder="Ваше сообщение" required></textarea>
                <button type="submit">Отправить</button>
            </form>
        </section>
    );
}

export default Contact;
