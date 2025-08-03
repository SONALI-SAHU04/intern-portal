document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const dashboardPage = document.getElementById('dashboard-page');
    const loginPage = document.getElementById('login-page');
    const internNameSpan = document.getElementById('intern-name');
    const referralCodeP = document.getElementById('referral-code');
    const donationsRaisedP = document.getElementById('donations-raised');
    const logoutBtn = document.getElementById('logout-btn');

    // Mocks for local testing
    const mockUserData = (name) => ({
        name: name,
        referral_code: `yourname2025`,
        donations: 1500, // Dummy number
    });

    const mockLeaderboardData = [
        { name: 'Alice', donations: 5000 },
        { name: 'Bob', donations: 4500 },
        { name: 'Charlie', donations: 3000 },
        { name: 'Your Name', donations: 1500 },
    ];

    const showPage = (pageId) => {
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        document.getElementById(pageId).classList.add('active');
    };

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        localStorage.setItem('internName', username);

        // Fetch data from Flask backend
        try {
            const response = await fetch(`/api/intern/${username}`);
            const data = await response.json();
            
            // Populate dashboard with fetched data
            internNameSpan.textContent = data.name;
            referralCodeP.textContent = data.referral_code;
            donationsRaisedP.textContent = `₹${data.donations.toLocaleString()}`;
            showPage('dashboard-page');
        } catch (error) {
            console.error('Error fetching intern data:', error);
            // Fallback to mock data if API fails
            const userData = mockUserData(username);
            internNameSpan.textContent = userData.name;
            referralCodeP.textContent = userData.referral_code;
            donationsRaisedP.textContent = `₹${userData.donations.toLocaleString()}`;
            showPage('dashboard-page');
        }
    });

    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('internName');
        showPage('login-page');
    });

    // Optional: Fetch leaderboard data
    const fetchLeaderboard = async () => {
        const leaderboardList = document.getElementById('leaderboard-list');
        // Fetch data from Flask backend
        try {
            const response = await fetch('/api/leaderboard');
            const data = await response.json();
            leaderboardList.innerHTML = data.map(item => `
                <li>${item.name}: ₹${item.donations.toLocaleString()}</li>
            `).join('');
        } catch (error) {
            console.error('Error fetching leaderboard:', error);
            // Fallback to mock data if API fails
            leaderboardList.innerHTML = mockLeaderboardData.map(item => `
                <li>${item.name}: ₹${item.donations.toLocaleString()}</li>
            `).join('');
        }
    };
});