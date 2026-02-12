// Claude PWA Application
class ClaudeChat {
    constructor() {
        this.apiKey = localStorage.getItem('claude_api_key');
        this.model = localStorage.getItem('claude_model') || 'claude-sonnet-4-5-20250929';
        this.messages = [];
        this.isLoading = false;
        
        this.init();
    }

    init() {
        this.setupElements();
        this.setupEventListeners();
        this.setupPWA();
        
        if (this.apiKey) {
            this.showChat();
        } else {
            this.showSetup();
        }
    }

    setupElements() {
        // Setup
        this.apiSetup = document.getElementById('api-setup');
        this.apiKeyInput = document.getElementById('api-key-input');
        this.saveKeyBtn = document.getElementById('save-key-btn');
        
        // Chat
        this.chatContainer = document.getElementById('chat-container');
        this.messagesDiv = document.getElementById('messages');
        this.messageInput = document.getElementById('message-input');
        this.sendButton = document.getElementById('send-button');
        
        // Settings
        this.settingsBtn = document.getElementById('settings-btn');
        this.settingsModal = document.getElementById('settings-modal');
        this.settingsApiKey = document.getElementById('settings-api-key');
        this.modelSelect = document.getElementById('model-select');
        this.changeKeyBtn = document.getElementById('change-key-btn');
        this.closeSettingsBtn = document.getElementById('close-settings-btn');
        
        // Install
        this.installButton = document.getElementById('install-button');
    }

    setupEventListeners() {
        // Setup
        this.saveKeyBtn.addEventListener('click', () => this.saveApiKey());
        this.apiKeyInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.saveApiKey();
        });
        
        // Chat
        this.sendButton.addEventListener('click', () => this.sendMessage());
        this.messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });
        
        // Auto-resize textarea
        this.messageInput.addEventListener('input', () => {
            this.messageInput.style.height = 'auto';
            this.messageInput.style.height = this.messageInput.scrollHeight + 'px';
        });
        
        // Settings
        this.settingsBtn.addEventListener('click', () => this.openSettings());
        this.closeSettingsBtn.addEventListener('click', () => this.closeSettings());
        this.changeKeyBtn.addEventListener('click', () => this.changeApiKey());
        this.modelSelect.addEventListener('change', (e) => {
            this.model = e.target.value;
            localStorage.setItem('claude_model', this.model);
        });
        
        // Close modal on background click
        this.settingsModal.addEventListener('click', (e) => {
            if (e.target === this.settingsModal) this.closeSettings();
        });
    }

    setupPWA() {
        // Register service worker
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('service-worker.js')
                .then(() => console.log('Service Worker registered'))
                .catch(err => console.error('Service Worker registration failed:', err));
        }

        // Install prompt
        let deferredPrompt;
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredPrompt = e;
            this.installButton.style.display = 'block';
            
            this.installButton.addEventListener('click', async () => {
                if (deferredPrompt) {
                    deferredPrompt.prompt();
                    const { outcome } = await deferredPrompt.userChoice;
                    console.log(`Install prompt ${outcome}`);
                    deferredPrompt = null;
                    this.installButton.style.display = 'none';
                }
            });
        });
    }

    showSetup() {
        this.apiSetup.style.display = 'flex';
        this.chatContainer.style.display = 'none';
        this.settingsBtn.style.display = 'none';
    }

    showChat() {
        this.apiSetup.style.display = 'none';
        this.chatContainer.style.display = 'flex';
        this.settingsBtn.style.display = 'flex';
        this.messageInput.focus();
    }

    saveApiKey() {
        const key = this.apiKeyInput.value.trim();
        
        if (!key) {
            this.showError('Please enter an API key');
            return;
        }
        
        if (!key.startsWith('sk-ant-')) {
            this.showError('API key should start with "sk-ant-"');
            return;
        }
        
        this.apiKey = key;
        localStorage.setItem('claude_api_key', key);
        this.showChat();
    }

    openSettings() {
        this.settingsApiKey.value = this.apiKey.substring(0, 20) + '...';
        this.modelSelect.value = this.model;
        this.settingsModal.style.display = 'flex';
    }

    closeSettings() {
        this.settingsModal.style.display = 'none';
    }

    changeApiKey() {
        if (confirm('Are you sure you want to change your API key? Your conversation history will be preserved.')) {
            localStorage.removeItem('claude_api_key');
            this.apiKey = null;
            this.closeSettings();
            this.showSetup();
        }
    }

    async sendMessage() {
        const content = this.messageInput.value.trim();
        
        if (!content || this.isLoading) return;
        
        // Add user message
        this.addMessage(content, 'user');
        this.messageInput.value = '';
        this.messageInput.style.height = 'auto';
        
        // Show loading
        this.isLoading = true;
        this.sendButton.disabled = true;
        this.showTypingIndicator();
        
        try {
            const response = await this.callClaudeAPI(content);
            this.removeTypingIndicator();
            this.addMessage(response, 'assistant');
        } catch (error) {
            this.removeTypingIndicator();
            this.addMessage(`Error: ${error.message}`, 'assistant');
            this.showError(error.message);
        } finally {
            this.isLoading = false;
            this.sendButton.disabled = false;
            this.messageInput.focus();
        }
    }

    async callClaudeAPI(userMessage) {
        const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': this.apiKey,
                'anthropic-version': '2023-06-01'
            },
            body: JSON.stringify({
                model: this.model,
                max_tokens: 1024,
                messages: [
                    {
                        role: 'user',
                        content: userMessage
                    }
                ]
            })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error?.message || 'API request failed');
        }

        const data = await response.json();
        return data.content[0].text;
    }

    addMessage(content, role) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${role}`;
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.textContent = content;
        
        messageDiv.appendChild(contentDiv);
        this.messagesDiv.appendChild(messageDiv);
        
        // Scroll to bottom
        this.messagesDiv.scrollTop = this.messagesDiv.scrollHeight;
        
        // Store message
        this.messages.push({ role, content });
    }

    showTypingIndicator() {
        const indicator = document.createElement('div');
        indicator.className = 'message assistant';
        indicator.id = 'typing-indicator';
        
        const content = document.createElement('div');
        content.className = 'message-content';
        
        const typing = document.createElement('div');
        typing.className = 'typing-indicator';
        typing.innerHTML = `
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        `;
        
        content.appendChild(typing);
        indicator.appendChild(content);
        this.messagesDiv.appendChild(indicator);
        
        this.messagesDiv.scrollTop = this.messagesDiv.scrollHeight;
    }

    removeTypingIndicator() {
        const indicator = document.getElementById('typing-indicator');
        if (indicator) {
            indicator.remove();
        }
    }

    showError(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        
        document.body.appendChild(errorDiv);
        
        setTimeout(() => {
            errorDiv.remove();
        }, 5000);
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new ClaudeChat();
});
