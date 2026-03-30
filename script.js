// ========== DARK/LIGHT MODE FUNCTIONALITY ==========

// Elementos DOM
const body = document.body;
const toggleButton = document.createElement('button');

// Configuração inicial
let isDarkMode = true; // Começa no dark mode (padrão Netflix)

// Cria o botão de toggle
function createToggleButton() {
    toggleButton.innerHTML = '☀️'; // Sol para light mode
    toggleButton.className = 'theme-toggle';
    toggleButton.setAttribute('aria-label', 'Alternar para modo claro');
    toggleButton.title = 'Alternar tema';

    // Estilos inline para o botão
    Object.assign(toggleButton.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        width: '50px',
        height: '50px',
        borderRadius: '50%',
        border: 'none',
        cursor: 'pointer',
        fontSize: '20px',
        zIndex: '1000',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
    });

    // Adiciona evento de clique
    toggleButton.addEventListener('click', toggleTheme);

    // Adiciona ao body
    body.appendChild(toggleButton);

    // Aplica o tema inicial
    applyTheme();
}

// Função para alternar tema
function toggleTheme() {
    isDarkMode = !isDarkMode;
    applyTheme();

    // Animação do botão
    toggleButton.style.transform = 'scale(0.9)';
    setTimeout(() => {
        toggleButton.style.transform = 'scale(1)';
    }, 150);
}

// Função para aplicar o tema
function applyTheme() {
    if (isDarkMode) {
        // Dark mode (Netflix padrão)
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        toggleButton.innerHTML = '☀️';
        toggleButton.setAttribute('aria-label', 'Alternar para modo claro');
        toggleButton.title = 'Alternar para modo claro';

        // Estilos do botão no dark mode
        Object.assign(toggleButton.style, {
            backgroundColor: '#fff',
            color: '#000',
            boxShadow: '0 4px 12px rgba(255,255,255,0.3)'
        });
    } else {
        // Light mode
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        toggleButton.innerHTML = '🌙';
        toggleButton.setAttribute('aria-label', 'Alternar para modo escuro');
        toggleButton.title = 'Alternar para modo escuro';

        // Estilos do botão no light mode
        Object.assign(toggleButton.style, {
            backgroundColor: '#000',
            color: '#fff',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
        });
    }

    // Salva a preferência no localStorage
    localStorage.setItem('netflix-theme', isDarkMode ? 'dark' : 'light');
}

// Função para carregar tema salvo
function loadSavedTheme() {
    const savedTheme = localStorage.getItem('netflix-theme');
    if (savedTheme === 'light') {
        isDarkMode = false;
    } else {
        isDarkMode = true; // Padrão é dark
    }
}

// Função para detectar preferência do sistema
function detectSystemPreference() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
        // Se o usuário prefere light mode no sistema, mas não temos preferência salva
        if (!localStorage.getItem('netflix-theme')) {
            isDarkMode = false;
        }
    }
}

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    loadSavedTheme();
    detectSystemPreference();
    createToggleButton();
    setupProfileNavigation();
});

// Função para configurar navegação dos perfis
function setupProfileNavigation() {
    const profiles = document.querySelectorAll('.profile-item .profile');
    
    profiles.forEach(profile => {
        profile.style.cursor = 'pointer';
        profile.addEventListener('click', function() {
            const img = this.querySelector('img');
            const name = this.querySelector('p').textContent;
            
            // Salva no localStorage
            localStorage.setItem('perfilAtivoNome', name);
            localStorage.setItem('perfilAtivoImagem', img.src);
            
            // Redireciona para o catálogo
            window.location.href = 'catalogo/catalogo.html';
        });
    });
}

// Listener para mudanças na preferência do sistema
if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
        // Só muda se não houver preferência salva
        if (!localStorage.getItem('netflix-theme')) {
            isDarkMode = !e.matches; // Se matches dark, isDarkMode = true
            applyTheme();
        }
    });
}