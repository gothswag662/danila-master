// Mobile menu
const burger = document.getElementById('navBurger');
const navList = document.querySelector('.nav__list');

if (burger && navList) {
    burger.addEventListener('click', () => {
        const isOpen = navList.classList.toggle('open');
        burger.setAttribute('aria-expanded', isOpen);
    });

    document.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => {
            navList.classList.remove('open');
            burger.setAttribute('aria-expanded', 'false');
        });
    });
}

// Theme toggle
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
}

const savedTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
applyTheme(savedTheme);

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const current = html.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
    });
}

// FAQ accordion
document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
        const answer = btn.nextElementSibling;
        const isOpen = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', !isOpen);
        btn.querySelector('.faq-question__toggle').textContent = isOpen ? '+' : '–';
        if (answer) answer.hidden = !answer.hidden;
    });
});

// Form handling
const form = document.getElementById('contactForm');
const success = document.getElementById('formSuccess');
const submitBtn = document.getElementById('formSubmit');

function resetForm() {
    if (form) form.reset();
    if (form) form.hidden = false;
    if (success) success.hidden = true;
}

if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Отправляется...';
        }

        await new Promise(r => setTimeout(r, 1200));

        if (form) form.hidden = true;
        if (success) success.hidden = false;
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Отправить заявку';
        }
    });
}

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