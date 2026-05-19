document.addEventListener('DOMContentLoaded', () => {
    // Dynamic Navbar Login/Profile Button
    const navLoginBtn = document.getElementById('navLoginBtn');
    if (navLoginBtn && localStorage.getItem('isLoggedIn') === 'true') {
        navLoginBtn.textContent = 'Profile';
        navLoginBtn.href = 'profile.html';
    }

    const urlParams = new URLSearchParams(window.location.search);
    let taskName = urlParams.get('task');
    
    if (!taskName) {
        taskName = "Unknown Task";
    }

    const taskDisplay = document.getElementById('taskNameDisplay');
    if (taskDisplay) {
        taskDisplay.textContent = `For task: ${taskName}`;
    }

    const form = document.getElementById('proofForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const btn = form.querySelector('button[type="submit"]');
            btn.textContent = 'Uploading...';
            btn.style.opacity = '0.7';
            btn.style.cursor = 'wait';

            setTimeout(() => {
                let completedTasks = [];
                const savedTasks = localStorage.getItem('completedTasks');
                if (savedTasks) {
                    completedTasks = JSON.parse(savedTasks);
                }

                if (!completedTasks.includes(taskName)) {
                    completedTasks.push(taskName);
                }

                localStorage.setItem('completedTasks', JSON.stringify(completedTasks));

                btn.textContent = 'Success! Redirecting...';
                btn.style.backgroundColor = '#2d4a2d';

                setTimeout(() => {
                    window.location.href = 'actions.html';
                }, 1000);
            }, 1500);
        });
    }
});
