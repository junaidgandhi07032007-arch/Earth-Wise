document.addEventListener('DOMContentLoaded', () => {
    const navLoginBtn = document.getElementById('navLoginBtn');
    if (navLoginBtn && localStorage.getItem('isLoggedIn') === 'true') {
        navLoginBtn.textContent = 'Profile';
        navLoginBtn.href = 'profile.html';
    }

    const infoCards = document.querySelectorAll('.info-card');
    infoCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px)';
            card.style.boxShadow = '0 10px 20px rgba(74, 124, 74, 0.15)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = 'none';
        });
    });

    const stepCards = document.querySelectorAll('.step-card');
    stepCards.forEach((card, index) => {
        card.addEventListener('click', () => {
            const pages = ['ecoguide.html', 'actions.html', 'tracker.html', 'premium.html'];
            window.location.href = pages[index];
        });
    });

    const loginForm = document.querySelector('#loginModal form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = loginForm.querySelector('button[type="submit"]');
            if (btn) {
                btn.textContent = 'Logging in...';
                setTimeout(() => {
                    localStorage.setItem('isLoggedIn', 'true');
                    window.location.href = 'actions.html';
                }, 1000);
            }
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    const nav = document.querySelector('nav');
    if (nav) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                nav.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
            } else {
                nav.style.boxShadow = 'none';
            }
        });
    }
});
