document.addEventListener('DOMContentLoaded', () => {
    // Dynamic Navbar Login/Profile Button
    const navLoginBtn = document.getElementById('navLoginBtn');
    if (navLoginBtn && localStorage.getItem('isLoggedIn') === 'true') {
        navLoginBtn.textContent = 'Profile';
        navLoginBtn.href = 'profile.html';
    }

    let completedTasks = [];
    const savedTasks = localStorage.getItem('completedTasks');
    if (savedTasks) {
        completedTasks = JSON.parse(savedTasks);
    }

    const overviewVals = document.querySelectorAll('.overview-val');
    if (overviewVals.length >= 2) {
        const treesElement = overviewVals[0]; // The 14
        const pointsElement = overviewVals[1]; // The 420
        
        let basePoints = 420; // Default mockup points
        let baseTrees = 14; 
        
        if (completedTasks.length > 0) {
            basePoints += (completedTasks.length * 20); // 20 points per task
            baseTrees += Math.floor(completedTasks.length / 2); // 1 tree every 2 tasks
        }
        
        pointsElement.textContent = basePoints;
        treesElement.textContent = baseTrees;
    }

    const goalFills = document.querySelectorAll('.goal-fill');
    if (goalFills.length > 0) {
        goalFills.forEach(fill => {
            const targetWidth = fill.style.width;
            fill.style.width = '0%';
            fill.style.transition = 'width 1.5s ease-in-out';
            
            setTimeout(() => {
                fill.style.width = targetWidth;
            }, 100);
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
