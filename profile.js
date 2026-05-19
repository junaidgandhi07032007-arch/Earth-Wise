document.addEventListener('DOMContentLoaded', () => {
    // Check auth
    if (localStorage.getItem('isLoggedIn') !== 'true') {
        window.location.href = 'login.html';
        return;
    }

    // Load tasks
    let completedTasks = [];
    const savedTasks = localStorage.getItem('completedTasks');
    if (savedTasks) {
        completedTasks = JSON.parse(savedTasks);
    }

    const taskList = document.getElementById('completedTasksList');
    const noTasksMsg = document.getElementById('noTasksMsg');
    const statsText = document.getElementById('statsText');

    if (completedTasks.length > 0) {
        completedTasks.forEach(task => {
            const li = document.createElement('li');
            li.textContent = task;
            taskList.appendChild(li);
        });
        
        const basePoints = 420 + (completedTasks.length * 20);
        const baseTrees = 14 + Math.floor(completedTasks.length / 2);
        statsText.innerHTML = `You have earned <strong>${basePoints}</strong> points and planted <strong>${baseTrees}</strong> trees!`;
    } else {
        noTasksMsg.style.display = 'block';
    }

    document.getElementById('logoutBtn').addEventListener('click', () => {
        localStorage.removeItem('isLoggedIn');
        window.location.href = 'index.html';
    });
});
