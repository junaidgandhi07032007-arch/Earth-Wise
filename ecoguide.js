document.addEventListener('DOMContentLoaded', () => {
    // Dynamic Navbar Login/Profile Button
    const navLoginBtn = document.getElementById('navLoginBtn');
    if (navLoginBtn && localStorage.getItem('isLoggedIn') === 'true') {
        navLoginBtn.textContent = 'Profile';
        navLoginBtn.href = 'profile.html';
    }

    // Nav Bar Scroll Effect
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

    // Interactive Reveal Buttons
    const revealBtns = document.querySelectorAll('.reveal-btn');
    revealBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const box = btn.nextElementSibling;
            if (box && box.classList.contains('interactive-box')) {
                // If it's currently showing, hide it
                if (box.style.display === 'block') {
                    box.style.display = 'none';
                    btn.textContent = 'Did you know?';
                    btn.style.backgroundColor = '#4a7c4a'; // normal green
                } else {
                    // Otherwise, show it
                    box.style.display = 'block';
                    btn.textContent = 'Hide fact';
                    btn.style.backgroundColor = '#1a3c1a'; // dark green
                }
            }
        });
    });
});
