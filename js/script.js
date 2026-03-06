// ============================================
// Navigation & Section Management
// ============================================

/**
 * Get the current tab from URL query parameter
 * @returns {string} The current tab name or 'admission' as default
 */
function getCurrentTab() {
    const params = new URLSearchParams(window.location.search);
    return params.get('tab') || 'admission';
}

/**
 * Update the URL with the current tab
 * @param {string} tabId - The tab ID to set in URL
 */
function updateTabURL(tabId) {
    const url = new URL(window.location);
    url.searchParams.set('tab', tabId);
    window.history.pushState({ tab: tabId }, '', url);
}

/**
 * Show a specific section and hide others
 * @param {string} id - The section ID to display
 */
function show(id) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    const section = document.getElementById(id);
    if (section) {
        section.classList.add('active');
        updateTabURL(id);
    }
    
    // Update active tab button styling
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-tab') === id) {
            btn.classList.add('active');
        }
    });
}

/**
 * Show a subsection within a section
 * @param {string} subId - The subsection ID to display
 */
function showSub(subId) {
    document.querySelectorAll('.sub-section').forEach(s => s.style.display = 'none');
    const subSection = document.getElementById(subId);
    if (subSection) {
        subSection.style.display = 'block';
    }
}

/**
 * Show info section and execute specific function
 * @param {string} id - The section ID to display
 */
function showInfo(id) {
    show(id);
    if (id === 'parking') {
        refreshParking();
    }
}

// ============================================
// Table Toggle Functions
// ============================================

/**
 * Toggle Computer Engineering timetable visibility
 */
function toggleTable() {
    const table = document.getElementById('ceTable');
    if (table) {
        table.style.display = (table.style.display === "none") ? "block" : "none";
    }
}

/**
 * Toggle Mechanical Engineering timetable visibility
 */
function toggleMechTable() {
    const table = document.getElementById("mechTable");
    if (table) {
        table.style.display = (table.style.display === "none") ? "block" : "none";
    }
}

/**
 * Toggle Electrical Engineering timetable visibility
 */
function toggleEETable() {
    const table = document.getElementById("eeTable");
    if (table) {
        table.style.display = (table.style.display === "none") ? "block" : "none";
    }
}

/**
 * Toggle Pharmacy timetable visibility
 */
function togglePharmaTable() {
    const table = document.getElementById("pharmaTable");
    if (table) {
        table.style.display = (table.style.display === "none") ? "block" : "none";
    }
}

/**
 * Toggle Fashion Designing timetable visibility
 */
function toggleFashionTable() {
    const table = document.getElementById("fashionTable");
    if (table) {
        table.style.display = (table.style.display === "none") ? "block" : "none";
    }
}

// ============================================
// Parking Management
// ============================================

/**
 * Refresh parking availability with random numbers
 */
function refreshParking() {
    const bikes = Math.floor(Math.random() * 80) + 5;
    const cars = Math.floor(Math.random() * 20) + 2;

    const bikeStatus = document.getElementById('bikeStatus');
    const carStatus = document.getElementById('carStatus');

    if (bikeStatus) bikeStatus.innerText = bikes;
    if (carStatus) carStatus.innerText = cars;
}

// ============================================
// Student Portal - Authentication
// ============================================

/**
 * Validate student login credentials
 */
function checkLogin() {
    const pass = document.getElementById('studentPass')?.value || '';
    const name = document.getElementById('studentName')?.value || '';
    const gmail = document.getElementById('studentGmail')?.value || '';
    const gender = document.querySelector('input[name="gender"]:checked');
    const error = document.getElementById('loginError');

    const CORRECT_PASSWORD = 'sou@26';

    if (pass === CORRECT_PASSWORD) {
        // Login Success
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('portalContent').style.display = 'block';

        // Update display values
        const displayName = document.getElementById('displayStudentName');
        const displayGmail = document.getElementById('displayGmail');
        const displayGender = document.getElementById('displayGender');

        if (displayName) displayName.innerText = name || "Rahul Kumar Sharma";
        if (displayGmail) displayGmail.innerText = gmail || "rahul.s@silveroak.edu.in";
        if (displayGender) displayGender.innerText = gender ? gender.value : "Not Selected";

        if (error) error.style.display = 'none';
    } else {
        // Login Fail
        if (error) error.style.display = 'block';
    }
}

/**
 * Logout from student portal
 */
function logout() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('portalContent').style.display = 'none';

    // Clear form fields
    const studentPass = document.getElementById('studentPass');
    const studentName = document.getElementById('studentName');
    const studentGmail = document.getElementById('studentGmail');

    if (studentPass) studentPass.value = '';
    if (studentName) studentName.value = '';
    if (studentGmail) studentGmail.value = '';

    // Clear gender selection
    document.querySelectorAll('input[name="gender"]').forEach(el => el.checked = false);

    // Clear error message
    const error = document.getElementById('loginError');
    if (error) error.style.display = 'none';
}

// ============================================
// Initialize Page
// ============================================

/**
 * Initialize the page when DOM is loaded
 */
document.addEventListener('DOMContentLoaded', function() {
    // Show the section based on URL parameter (default to admission)
    const currentTab = getCurrentTab();
    show(currentTab);
});

/**
 * Handle browser back/forward button
 */
window.addEventListener('popstate', function(event) {
    const tab = getCurrentTab();
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    const section = document.getElementById(tab);
    if (section) {
        section.classList.add('active');
    }
    
    // Update active tab button
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-tab') === tab) {
            btn.classList.add('active');
        }
    });
});
