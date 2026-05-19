document.addEventListener('DOMContentLoaded', () => {
    // Dynamic Navbar Login/Profile Button
    const navLoginBtn = document.getElementById('navLoginBtn');
    if (navLoginBtn && localStorage.getItem('isLoggedIn') === 'true') {
        navLoginBtn.textContent = 'Profile';
        navLoginBtn.href = 'profile.html';
    }

    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            if (btn) {
                btn.textContent = 'Logging in...';
                btn.style.opacity = '0.8';
                btn.style.cursor = 'wait';
                
                setTimeout(() => {
                    btn.textContent = 'Success! Redirecting...';
                    btn.style.backgroundColor = '#4a7c4a'; // Switch to theme green on success
                    
                    // Mark as logged in
                    localStorage.setItem('isLoggedIn', 'true');
                    
                    setTimeout(() => {
                        window.location.href = 'actions.html';
                    }, 1000);
                }, 1000);
            }
        });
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
});
