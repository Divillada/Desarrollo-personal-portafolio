// ── Menú hamburguesa ──
const hamburger = document.querySelector('.hamburger');
const navLinks   = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// ── Scroll suave ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const el = document.querySelector(this.getAttribute('href'));
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// ── Botón scroll hacia arriba ──
const scrollBtn = document.createElement('button');
scrollBtn.innerHTML = '↑';
Object.assign(scrollBtn.style, {
    position: 'fixed', bottom: '20px', right: '20px',
    background: 'linear-gradient(135deg, #1a237e, #00bcd4)',
    color: 'white', border: 'none', borderRadius: '50%',
    width: '50px', height: '50px', fontSize: '20px', cursor: 'pointer',
    opacity: '0', visibility: 'hidden', transition: 'all 0.3s ease',
    zIndex: '1000', boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
});
document.body.appendChild(scrollBtn);

scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

window.addEventListener('scroll', () => {
    const show = window.pageYOffset > 300;
    scrollBtn.style.opacity      = show ? '1' : '0';
    scrollBtn.style.visibility   = show ? 'visible' : 'hidden';
});

// ── Efecto typewriter en el título ──
window.addEventListener('load', () => {
    const h1 = document.querySelector('h1');
    if (!h1) return;
    const txt = h1.textContent;
    h1.textContent = '';
    let i = 0;
    const type = () => {
        if (i < txt.length) { h1.textContent += txt[i++]; setTimeout(type, 80); }
    };
    type();
});

// ── Cierre del menú con tecla Escape ──
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navLinks.classList.contains('active')) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    }
});