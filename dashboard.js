// Check authentication
const token = localStorage.getItem('authToken');
if (!token && window.location.pathname.includes('dashboard.html')) {
    window.location.href = 'login.html';
}

// Set user name
const userName = localStorage.getItem('userName');
if (userName) {
    const welcomeElements = document.querySelectorAll('#welcomeName, #userNameDisplay span');
    welcomeElements.forEach(el => {
        if (el.id === 'welcomeName') el.textContent = userName.split(' ')[0];
        else if (el.parentElement.id === 'userNameDisplay') el.textContent = `Welcome back, ${userName}`;
    });
}

// Navigation between dashboard pages
const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.dashboard-page');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const pageId = link.dataset.page;
        
        // Update active states
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        
        pages.forEach(page => page.classList.remove('active'));
        document.getElementById(`${pageId}Page`).classList.add('active');
    });
});

// Logout functionality
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('userName');
        localStorage.removeItem('userEmail');
        window.location.href = 'login.html';
    });
}

// Order buttons
const orderButtons = document.querySelectorAll('.btn-order, .btn-order-sm');
orderButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        alert('Item added to cart! Please login to complete your order.');
    });
});

// Profile save
const saveProfileBtn = document.querySelector('.profile-form .btn-primary');
if (saveProfileBtn) {
    saveProfileBtn.addEventListener('click', () => {
        const newName = document.getElementById('profileName').value;
        const newEmail = document.getElementById('profileEmail').value;
        
        localStorage.setItem('userName', newName);
        localStorage.setItem('userEmail', newEmail);
        
        alert('Profile updated successfully!');
        location.reload();
    });
}

// Search functionality
const searchInput = document.querySelector('.header-search input');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        // Implement search logic here
        console.log('Searching for:', searchTerm);
    });
}

// Load user data for profile
async function loadUserProfile() {
    try {
        const response = await fetch(`${API_URL}/profile`, {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('authToken')}`
            }
        });
        
        if (response.ok) {
            const data = await response.json();
            document.getElementById('profileName').value = data.name;
            document.getElementById('profileEmail').value = data.email;
        }
    } catch (error) {
        console.error('Error loading profile:', error);
    }
}

// Load order history
async function loadOrderHistory() {
    // This would fetch from your backend
    console.log('Loading order history...');
}

// Initialize dashboard
if (window.location.pathname.includes('dashboard.html')) {
    loadUserProfile();
    loadOrderHistory();
}