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

    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('input[type="submit"]');
            if (btn) {
                btn.value = 'Processing Payment...';
                btn.style.opacity = '0.8';
                btn.style.cursor = 'wait';
                
                setTimeout(() => {
                    btn.value = 'Payment Successful! Redirecting...';
                    btn.style.backgroundColor = '#4a7c4a'; 
                    
                    setTimeout(() => {
                        window.location.href = 'index.html';
                    }, 1500);
                }, 2000);
            }
        });
    }
});
