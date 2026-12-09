const usernameElement = document.getElementById('username');
const logoutBtn = document.getElementById('logoutBtn');

// GET LOGGED IN USER
const loadDashboard = async () => {
    try {
        const response = await fetch('/api/auth/getUser');

        if (response.status === 401) {
            window.location.href = '/login';
            return;
        }

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        usernameElement.textContent = data.username;

    } catch (error) {
        console.error(error);
        window.location.href = '/login';
    }
};

loadDashboard();

// LOGOUT
logoutBtn.addEventListener('click', async () => {
    try {
        const response = await fetch('/api/auth/logout', {
            method: 'POST'
        });

        if (response.ok) {
            window.location.href = '/login';
        }
    } catch (error) {
        console.error(error);
    }
});