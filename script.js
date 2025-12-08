document.addEventListener('DOMContentLoaded', () => {
    // Screens
    const screens = {
        welcome: document.getElementById('welcome-screen'),
        language: document.getElementById('language-screen'),
        terms: document.getElementById('terms-screen'),
        auth: document.getElementById('auth-screen'),
        main: document.getElementById('main-app-screen'),
        settings: document.getElementById('settings-screen')
    };

    // --- Navigation Functions ---
    const showScreen = (screenId) => {
        for (const key in screens) {
            screens[key].classList.remove('active');
        }
        screens[screenId].classList.add('active');
    };

    // --- Element Grabbing ---
    const languageSelectBtn = document.getElementById('language-select-btn');
    const languageList = document.getElementById('language-list');
    const termsBackBtn = document.getElementById('terms-back-btn');
    const termsAgreeBtn = document.getElementById('terms-agree-btn');
    const authBackBtn = document.getElementById('auth-back-btn');
    const loginLink = document.getElementById('login-link');
    const registerBtn = document.getElementById('register-btn');
    const menuBtn = document.getElementById('menu-btn');
    const sidePanel = document.getElementById('side-panel');
    const sendBtn = document.getElementById('send-btn');
    const chatInput = document.getElementById('chat-input');
    const messageArea = document.getElementById('message-area');
    const chatTitle = document.getElementById('chat-title');
    const toolsBtn = document.getElementById('tools-btn');
    const toolsMenu = document.getElementById('tools-menu');
    const createCodeBtn = document.getElementById('create-code-btn');
    const codePreviewModal = document.getElementById('code-preview-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const settingsBtn = document.getElementById('settings-btn');
    const settingsBackBtn = document.getElementById('settings-back-btn');
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const darkModeStyleSheet = document.getElementById('dark-mode-styles');


    // --- Language Setup ---
    const languages = ['English', 'Hebrew', 'French', 'German', 'Polish', 'Italian'];
    languages.forEach(lang => {
        const langButton = document.createElement('button');
        langButton.textContent = lang;
        langButton.classList.add('language-option-btn');
        langButton.addEventListener('click', () => {
            console.log(`Selected language: ${lang}`);
            showScreen('terms');
        });
        languageList.appendChild(langButton);
    });

    // --- Navigation Event Listeners ---
    languageSelectBtn.addEventListener('click', () => showScreen('language'));
    termsBackBtn.addEventListener('click', () => showScreen('language'));
    termsAgreeBtn.addEventListener('click', () => showScreen('auth'));
    authBackBtn.addEventListener('click', () => showScreen('terms'));
    settingsBtn.addEventListener('click', () => showScreen('settings'));
    settingsBackBtn.addEventListener('click', () => showScreen('main'));

    registerBtn.addEventListener('click', () => {
        // Mock login - goes to main app
        showScreen('main');
        // Animate chat title after 5 seconds
        setTimeout(() => {
            const userName = document.getElementById('name').value || "User";
            chatTitle.textContent = `Shalom, ${userName}`;
        }, 5000);
    });

    // --- Auth Form Toggle ---
    loginLink.addEventListener('click', (e) => {
        e.preventDefault();
        const container = document.querySelector('.auth-container');
        const nameInput = document.getElementById('name');
        const title = container.querySelector('h2');
        const submitButton = document.getElementById('register-btn');
        const isRegistering = title.textContent === 'Register for Ivan';

        title.textContent = isRegistering ? 'Login to Ivan' : 'Register for Ivan';
        nameInput.style.display = isRegistering ? 'none' : 'block';
        submitButton.textContent = isRegistering ? 'Login' : 'Register';
        loginLink.textContent = isRegistering ? 'Create an account' : 'Login';
    });

    // --- Main App Functionality ---
    menuBtn.addEventListener('click', () => {
        sidePanel.classList.toggle('open');
    });

    sendBtn.addEventListener('click', () => {
        const messageText = chatInput.value.trim();
        if (messageText) {
            const messageEl = document.createElement('div');
            messageEl.textContent = messageText;
            messageArea.appendChild(messageEl);
            chatInput.value = '';
        }
    });

    // --- Tools Menu and Modal ---
    toolsBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent click from closing menu immediately
        toolsMenu.style.display = toolsMenu.style.display === 'block' ? 'none' : 'block';
    });

    createCodeBtn.addEventListener('click', () => {
        codePreviewModal.style.display = 'block';
        toolsMenu.style.display = 'none';
    });

    closeModalBtn.addEventListener('click', () => {
        codePreviewModal.style.display = 'none';
    });

    // --- Dark Mode ---
    const darkModeStyles = `
    body { background-color: #121212; color: #e0e0e0; }
    .screen { background-color: #121212; }
    .auth-container, .terms-container, .settings-container, #chat-container, .modal-content { background-color: #1e1e1e; color: #e0e0e0; }
    #chat-header { background-color: #1a1a1a; border-bottom: 1px solid #333; }
    #chat-header h2, #chat-header button { color: #f1f1f1; }
    #chat-input { background-color: #2c2c2c; border-color: #444; color: #f1f1f1; }
    #input-area { border-top: 1px solid #333; }
    #input-area button { background-color: #007bff; }
    .control-btn, .auth-btn { background-color: #333; color: #f1f1f1; border-color: #555; }
    a { color: #bb86fc; }
    `;

    darkModeToggle.addEventListener('change', () => {
        if (darkModeToggle.checked) {
            darkModeStyleSheet.innerHTML = darkModeStyles;
        } else {
            darkModeStyleSheet.innerHTML = '';
        }
    });

    // Close menu or modal if clicking outside
    window.addEventListener('click', (e) => {
        if (!toolsMenu.contains(e.target) && e.target !== toolsBtn) {
            toolsMenu.style.display = 'none';
        }
        if (e.target === codePreviewModal) {
            codePreviewModal.style.display = 'none';
        }
    });
});
