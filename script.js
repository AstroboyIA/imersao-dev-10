const themeToggleButton = document.getElementById('theme-toggle-button');
const body = document.body;

function toggleTheme() {
    body.classList.toggle('dark-mode');

    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        themeToggleButton.textContent = '☀️';
    } else {
        localStorage.setItem('theme', 'light');
        themeToggleButton.textContent = '🌙';
    }
}

themeToggleButton.addEventListener('click', toggleTheme);

document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('theme') === 'dark') {
        toggleTheme();
    }
});

const searchBox = document.getElementById('search-box');
const searchButton = document.getElementById('search-button');
const languageItems = document.querySelectorAll('.language-item');

searchButton.addEventListener('click', () => {
    const searchTerm = searchBox.value.toLowerCase();
    let found = false;

    languageItems.forEach(item => {
        
        item.style.display = 'flex';

        const languageName = item.querySelector('h2').textContent.toLowerCase();

        if (!found && languageName.includes(searchTerm)) {
            item.scrollIntoView({ behavior: 'smooth', block: 'center' });
            found = true; 
        }
    });
});

const backToTopButton = document.getElementById('back-to-top-btn');

window.onscroll = () => {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        backToTopButton.classList.add('show');
    } else {
        backToTopButton.classList.remove('show');
    }
};

backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});