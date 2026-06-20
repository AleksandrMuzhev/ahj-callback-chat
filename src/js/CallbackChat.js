class CallbackChat {
    constructor(container) {
        this.container = container;
        this.isOpen = false;
        this.element = null;
        this.init();
    }

    init() {
        this.render();
        this.bindEvents();
    }

    render() {
        this.element = document.createElement('div');
        this.element.className = 'callback-chat';
        this.element.innerHTML = `
            <div class="chat-form">
                <div class="chat-form-header">💬 Обратная связь</div>
                <div class="chat-form-body">
                    <div class="form-group">
                        <label for="chat-name">Ваше имя</label>
                        <input type="text" id="chat-name" placeholder="Иван Иванов">
                    </div>
                    <div class="form-group">
                        <label for="chat-message">Сообщение</label>
                        <textarea id="chat-message" placeholder="Введите ваше сообщение..."></textarea>
                    </div>
                    <button class="submit-btn" id="chat-submit">Отправить</button>
                </div>
            </div>
            <button class="chat-toggle-btn" id="chat-toggle">💬</button>
        `;
        this.container.appendChild(this.element);
    }

    bindEvents() {
        const toggleBtn = this.element.querySelector('#chat-toggle');
        const form = this.element.querySelector('.chat-form');
        const submitBtn = this.element.querySelector('#chat-submit');

        toggleBtn.addEventListener('click', () => {
            this.toggle();
        });

        submitBtn.addEventListener('click', () => {
            this.submitForm();
        });

        // Закрытие по Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.close();
            }
        });
    }

    toggle() {
        if (this.isOpen) {
            this.close();
        } else {
            this.open();
        }
    }

    open() {
        const form = this.element.querySelector('.chat-form');
        const toggleBtn = this.element.querySelector('#chat-toggle');

        form.classList.add('open');
        toggleBtn.classList.add('hidden');
        this.isOpen = true;
    }

    close() {
        const form = this.element.querySelector('.chat-form');
        const toggleBtn = this.element.querySelector('#chat-toggle');

        form.classList.remove('open');
        toggleBtn.classList.remove('hidden');
        this.isOpen = false;

        // Очищаем поля при закрытии
        this.clearForm();
    }

    submitForm() {
        const nameInput = this.element.querySelector('#chat-name');
        const messageInput = this.element.querySelector('#chat-message');

        const name = nameInput.value.trim();
        const message = messageInput.value.trim();

        if (!name || !message) {
            alert('Заполните все поля!');
            return;
        }

        // Имитация отправки
        console.log('Сообщение отправлено:', { name, message });
        alert('Сообщение отправлено!');

        this.clearForm();
        this.close();
    }

    clearForm() {
        const nameInput = this.element.querySelector('#chat-name');
        const messageInput = this.element.querySelector('#chat-message');

        nameInput.value = '';
        messageInput.value = '';
    }

    destroy() {
        if (this.element && this.element.parentNode) {
            this.element.remove();
        }
    }
}

module.exports = CallbackChat;