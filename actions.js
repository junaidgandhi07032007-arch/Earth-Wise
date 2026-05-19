document.addEventListener('DOMContentLoaded', () => {
    // Dynamic Navbar Login/Profile Button
    const navLoginBtn = document.getElementById('navLoginBtn');
    if (navLoginBtn && localStorage.getItem('isLoggedIn') === 'true') {
        navLoginBtn.textContent = 'Profile';
        navLoginBtn.href = 'profile.html';
    }

    const actionBtns = document.querySelectorAll('.finish-btn, .finish-extra-btn');
    
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

    // Retrieve completed tasks
    let completedTasks = [];
    const savedTasks = localStorage.getItem('completedTasks');
    if (savedTasks) {
        completedTasks = JSON.parse(savedTasks);
    }

    actionBtns.forEach((btn) => {
        // Find the title of the task
        let taskTitle = "Task";
        const taskBox = btn.parentElement;
        const h3 = taskBox.querySelector('h3');
        if (h3) {
            taskTitle = h3.textContent.trim();
        }

        // If completed, update button UI
        if (completedTasks.includes(taskTitle)) {
            setButtonCompleted(btn);
        }

        btn.addEventListener('click', () => {
            if (btn.classList.contains('completed')) return;

            if (!isLoggedIn) {
                showLoginPopup();
                return;
            }

            window.location.href = `proof.html?task=${encodeURIComponent(taskTitle)}`;
        });
    });

    function setButtonCompleted(btn) {
        btn.textContent = '✅ Completed';
        btn.style.backgroundColor = '#7a9c7a'; // Muted green
        btn.style.color = '#e8f5e8';
        btn.style.cursor = 'default';
        btn.classList.add('completed');
    }

    function showLoginPopup() {
        const overlay = document.createElement('div');
        overlay.style.position = 'fixed';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100%';
        overlay.style.height = '100%';
        overlay.style.backgroundColor = 'rgba(0,0,0,0.6)';
        overlay.style.display = 'flex';
        overlay.style.alignItems = 'center';
        overlay.style.justifyContent = 'center';
        overlay.style.zIndex = '1000';

        const popup = document.createElement('div');
        popup.style.backgroundColor = 'white';
        popup.style.padding = '40px';
        popup.style.borderRadius = '15px';
        popup.style.textAlign = 'center';
        popup.style.boxShadow = '0 10px 25px rgba(0,0,0,0.2)';

        const msg = document.createElement('h2');
        msg.textContent = 'Login Required';
        msg.style.marginBottom = '15px';
        msg.style.color = '#1a3c1a';

        const desc = document.createElement('p');
        desc.textContent = 'You must be logged in to complete tasks and earn points.';
        desc.style.marginBottom = '25px';

        const btnContainer = document.createElement('div');
        btnContainer.style.display = 'flex';
        btnContainer.style.justifyContent = 'center';
        btnContainer.style.gap = '15px';

        const loginBtn = document.createElement('a');
        loginBtn.href = 'login.html';
        loginBtn.textContent = 'Go to Login';
        loginBtn.style.padding = '10px 20px';
        loginBtn.style.backgroundColor = '#4a7c4a';
        loginBtn.style.color = 'white';
        loginBtn.style.textDecoration = 'none';
        loginBtn.style.borderRadius = '20px';

        const cancelBtn = document.createElement('button');
        cancelBtn.textContent = 'Cancel';
        cancelBtn.style.padding = '10px 20px';
        cancelBtn.style.backgroundColor = '#ccc';
        cancelBtn.style.border = 'none';
        cancelBtn.style.borderRadius = '20px';
        cancelBtn.style.cursor = 'pointer';

        cancelBtn.onclick = () => document.body.removeChild(overlay);

        btnContainer.appendChild(loginBtn);
        btnContainer.appendChild(cancelBtn);

        popup.appendChild(msg);
        popup.appendChild(desc);
        popup.appendChild(btnContainer);
        overlay.appendChild(popup);
        document.body.appendChild(overlay);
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
