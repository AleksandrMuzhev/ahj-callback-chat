const CallbackChat = require('./CallbackChat');

class App {
    constructor() {
        this.init();
    }

    init() {
        const container = document.getElementById('chat-widget');
        new CallbackChat(container);
    }
}

module.exports = App;