// Mobile menu
const burger = document.getElementById('navBurger');
const navList = document.querySelector('.nav__list');

burger.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('open');
    burger.setAttribute('aria-expanded', isOpen);
});

// Theme toggle
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
}

const savedTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
});

// FAQ accordion
document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
        const answer = btn.nextElementSibling;
        const isOpen = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', !isOpen);
        btn.querySelector('.faq-question__toggle').textContent = isOpen ? '+' : '–';
        answer.hidden = !answer.hidden;
    });
});

// Form handling
const form = document.getElementById('contactForm');
const success = document.getElementById('formSuccess');
const submitBtn = document.getElementById('formSubmit');

function resetForm() {
    form.reset();
    form.hidden = false;
    success.hidden = true;
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = 'Отправляется...';

    // Demo mode: show success without real Formspree POST
    // When client approves, replace VАШ_ID with real Formspree form ID
    await new Promise(r => setTimeout(r, 1200));

    form.hidden = true;
    success.hidden = false;
    submitBtn.disabled = false;
    submitBtn.textContent = 'Отправить заявку';
});

// Reveal on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.advantage-card, .service-card, .price-card, .gallery-item, .review-card, .faq-item, .contact-form, .contacts__info, .section__title').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
});