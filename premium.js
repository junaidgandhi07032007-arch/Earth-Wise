document.addEventListener('DOMContentLoaded', () => {
    // Dynamic Navbar Login/Profile Button
    const navLoginBtn = document.getElementById('navLoginBtn');
    if (navLoginBtn && localStorage.getItem('isLoggedIn') === 'true') {
        navLoginBtn.textContent = 'Profile';
        navLoginBtn.href = 'profile.html';
    }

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
