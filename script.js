// Main JavaScript file
document.addEventListener('DOMContentLoaded', function() {
    console.log('Document ready!');

    // Initialize UI components
    initializeUI();

    // Handle navigation and scrolling
    setupNavigation();

    // Setup auth-related event listeners
    setupAuthListeners();

    // Setup scheme and crop filters
    setupFilters();

    // Setup dashboard tabs
    setupDashboardTabs();
});

// Initialize UI components
function initializeUI() {
    // Mobile navigation toggle
    const hamburger = document.querySelector('.hamburger');
    const navbar = document.getElementById('navbar');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navbar.classList.toggle('active');
        });
    }

    // Close navigation when clicking outside
    document.addEventListener('click', (e) => {
        if (navbar && navbar.classList.contains('active') && !e.target.closest('.hamburger') && !e.target.closest('#navbar')) {
            navbar.classList.remove('active');
        }
    });

    // Set active navigation link based on current section
    highlightActiveNavLink();

    // CTA button in hero section
    const ctaBtn = document.querySelector('.cta-btn');
    if (ctaBtn) {
        ctaBtn.addEventListener('click', () => {
            document.getElementById('schemes').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Setup modal close buttons
    const closeButtons = document.querySelectorAll('.close-modal');
    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('.modal');
            if (modal) {
                modal.style.display = 'none';
            }
        });
    });

    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    });

    // Setup scheme details and application buttons
    setupSchemeButtons();

    // Setup crop detail buttons
    setupCropButtons();
}

// Setup navigation and scrolling
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }

            // Close mobile nav if open
            const navbar = document.getElementById('navbar');
            if (navbar && navbar.classList.contains('active')) {
                navbar.classList.remove('active');
            }
        });
    });

    // Highlight active nav link on scroll
    window.addEventListener('scroll', highlightActiveNavLink);
}

// Highlight active navigation link based on current scroll position
function highlightActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSectionId = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
            currentSectionId = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
            link.classList.add('active');
        }
    });
}

// Setup auth-related event listeners
function setupAuthListeners() {
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const authModal = document.getElementById('authModal');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const switchToRegister = document.getElementById('switchToRegister');
    const switchToLogin = document.getElementById('switchToLogin');
    
    // Login button click
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            if (authModal) {
                authModal.style.display = 'block';
                loginForm.classList.remove('hidden');
                registerForm.classList.add('hidden');
            }
        });
    }
    
    // Register button click
    if (registerBtn) {
        registerBtn.addEventListener('click', () => {
            if (authModal) {
                authModal.style.display = 'block';
                registerForm.classList.remove('hidden');
                loginForm.classList.add('hidden');
            }
        });
    }
    
    // Logout button click
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            handleLogout();
        });
    }
    
    // Switch between login and register forms
    if (switchToRegister) {
        switchToRegister.addEventListener('click', (e) => {
            e.preventDefault();
            loginForm.classList.add('hidden');
            registerForm.classList.remove('hidden');
        });
    }
    
    if (switchToLogin) {
        switchToLogin.addEventListener('click', (e) => {
            e.preventDefault();
            registerForm.classList.add('hidden');
            loginForm.classList.remove('hidden');
        });
    }
    
    // Handle form submissions
    const loginSubmitBtn = document.getElementById('loginSubmit');
    const registerSubmitBtn = document.getElementById('registerSubmit');
    
    if (loginSubmitBtn) {
        loginSubmitBtn.addEventListener('click', handleLogin);
    }
    
    if (registerSubmitBtn) {
        registerSubmitBtn.addEventListener('click', handleRegister);
    }
}

// Handle login form submission
function handleLogin() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const isAdmin = document.getElementById('adminRadio').checked;
    
    if (!email || !password) {
        alert('Please enter your email and password.');
        return;
    }
    
    // For demo purposes, simulate successful login
    const userType = isAdmin ? 'admin' : 'user';
    const userName = isAdmin ? 'Admin User' : 'Farmer User';
    simulateSuccessfulLogin(userName, email, userType);
}

// Handle register form submission
function handleRegister() {
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const phone = document.getElementById('registerPhone').value;
    const address = document.getElementById('registerAddress').value;
    
    if (!name || !email || !password) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // For demo purposes, simulate successful registration
    alert('Registration successful! Please login with your credentials.');
    
    // Switch to login form
    document.getElementById('registerForm').classList.add('hidden');
    document.getElementById('loginForm').classList.remove('hidden');
}

// Handle logout
function handleLogout() {
    // For demo purposes, simulate successful logout
    document.getElementById('loginBtn').classList.remove('hidden');
    document.getElementById('registerBtn').classList.remove('hidden');
    document.getElementById('logoutBtn').classList.add('hidden');
    document.getElementById('userDisplayName').classList.add('hidden');
    document.getElementById('userDisplayName').textContent = '';
    
    // Hide dashboard sections
    document.getElementById('userDashboard').classList.add('hidden');
    document.getElementById('adminDashboard').classList.add('hidden');
    
    // Hide admin controls
    document.getElementById('adminSchemeControls').classList.add('hidden');
    document.getElementById('adminCropControls').classList.add('hidden');
    
    alert('You have been logged out successfully.');
}

// Simulate successful login (demo purposes only)
function simulateSuccessfulLogin(name, email, userType) {
    // Hide auth modal
    document.getElementById('authModal').style.display = 'none';
    
    // Hide login/register buttons, show logout
    document.getElementById('loginBtn').classList.add('hidden');
    document.getElementById('registerBtn').classList.add('hidden');
    document.getElementById('logoutBtn').classList.remove('hidden');
    
    // Show user name
    const userDisplayElement = document.getElementById('userDisplayName');
    userDisplayElement.textContent = `Hello, ${name}`;
    userDisplayElement.classList.remove('hidden');
    
    // Set up appropriate dashboard
    if (userType === 'admin') {
        // Show admin dashboard
        document.getElementById('adminDashboard').classList.remove('hidden');
        
        // Show admin controls
        document.getElementById('adminSchemeControls').classList.remove('hidden');
        document.getElementById('adminCropControls').classList.remove('hidden');
        
        // Load admin data
        loadAdminDashboardData();
    } else {
        // Show user dashboard
        document.getElementById('userDashboard').classList.remove('hidden');
        
        // Load user data
        loadUserDashboardData(email);
    }
    
    alert(`Welcome, ${name}! You are now logged in.`);
}

// Load user dashboard data
function loadUserDashboardData(email) {
    // For demo purposes, populate with sample data
    const applicationsContainer = document.getElementById('applicationsContainer');
    
    if (applicationsContainer) {
        applicationsContainer.innerHTML = `
            <div class="application-card">
                <div class="application-header">
                    <h4>PM Kisan Samman Nidhi</h4>
                    <span class="application-status pending">Pending</span>
                </div>
                <div class="application-details">
                    <p><strong>Application ID:</strong> PMKSN-2023-001</p>
                    <p><strong>Applied On:</strong> July 15, 2023</p>
                </div>
            </div>
            <div class="application-card">
                <div class="application-header">
                    <h4>Pradhan Mantri Fasal Bima Yojana</h4>
                    <span class="application-status approved">Approved</span>
                </div>
                <div class="application-details">
                    <p><strong>Application ID:</strong> PMFBY-2023-004</p>
                    <p><strong>Applied On:</strong> June 5, 2023</p>
                    <p><strong>Approved On:</strong> June 20, 2023</p>
                </div>
            </div>
        `;
    }
    
    // Populate profile info
    document.getElementById('profileName').textContent = 'Farmer User';
    document.getElementById('profileEmail').textContent = email;
    document.getElementById('profilePhone').textContent = '+91 9876543210';
    document.getElementById('profileAddress').textContent = 'Sample Address, Village, District, State - 123456';
}

// Load admin dashboard data
function loadAdminDashboardData() {
    // For demo purposes, populate with sample data
    const pendingApplicationsContainer = document.getElementById('pendingApplicationsContainer');
    
    if (pendingApplicationsContainer) {
        pendingApplicationsContainer.innerHTML = `
            <div class="application-card admin-view">
                <div class="application-header">
                    <h4>PM Kisan Samman Nidhi</h4>
                    <span class="application-status pending">Pending Review</span>
                </div>
                <div class="application-details">
                    <p><strong>Application ID:</strong> PMKSN-2023-001</p>
                    <p><strong>Applicant:</strong> Farmer User</p>
                    <p><strong>Applied On:</strong> July 15, 2023</p>
                </div>
                <div class="application-actions">
                    <button class="btn view-details-btn">View Details</button>
                    <button class="btn approve-btn">Approve</button>
                    <button class="btn reject-btn">Reject</button>
                </div>
            </div>
            <div class="application-card admin-view">
                <div class="application-header">
                    <h4>Soil Health Card Scheme</h4>
                    <span class="application-status pending">Pending Review</span>
                </div>
                <div class="application-details">
                    <p><strong>Application ID:</strong> SHCS-2023-007</p>
                    <p><strong>Applicant:</strong> Another Farmer</p>
                    <p><strong>Applied On:</strong> July 18, 2023</p>
                </div>
                <div class="application-actions">
                    <button class="btn view-details-btn">View Details</button>
                    <button class="btn approve-btn">Approve</button>
                    <button class="btn reject-btn">Reject</button>
                </div>
            </div>
        `;
    }
    
    // Set up action buttons for admin
    setupAdminActionButtons();
}

// Setup scheme details and application buttons
function setupSchemeButtons() {
    const viewDetailsButtons = document.querySelectorAll('.scheme-btn.view-details-btn');
    const applyButtons = document.querySelectorAll('.scheme-btn.apply-btn');
    const schemeModal = document.getElementById('schemeModal');
    
    // View details buttons
    viewDetailsButtons.forEach(button => {
        button.addEventListener('click', () => {
            const schemeCard = button.closest('.scheme-card');
            const schemeName = schemeCard.querySelector('h3').textContent;
            const schemeCategory = schemeCard.querySelector('.scheme-category').textContent;
            const schemeDescription = schemeCard.querySelector('p').textContent;
            
            // Populate scheme details in modal
            document.getElementById('schemeModalTitle').textContent = schemeName;
            document.getElementById('schemeModalContent').innerHTML = `
                <div class="scheme-category ${schemeCard.querySelector('.scheme-category').classList[1]}">${schemeCategory}</div>
                <p class="scheme-description">${schemeDescription}</p>
                <div class="scheme-full-details">
                    <h4>Eligibility Criteria</h4>
                    <ul>
                        <li>${schemeCard.querySelector('.detail-value').textContent}</li>
                        <li>Farmer should have a valid Aadhaar card</li>
                        <li>Farmer should have a bank account linked to Aadhaar</li>
                    </ul>
                    
                    <h4>Benefits</h4>
                    <ul>
                        <li>${schemeCard.querySelectorAll('.detail-value')[1].textContent}</li>
                        <li>Direct transfer to bank account</li>
                    </ul>
                    
                    <h4>Required Documents</h4>
                    <ul>
                        <li>Aadhaar Card</li>
                        <li>Land Records</li>
                        <li>Bank Account Details</li>
                        <li>Passport Size Photo</li>
                    </ul>
                    
                    <h4>How to Apply</h4>
                    <p>You can apply for this scheme by clicking the "Apply Now" button below. Make sure you have all required documents ready before applying.</p>
                </div>
                <button class="btn apply-btn apply-now-modal">Apply Now</button>
            `;
            
            // Show modal with scheme details
            document.getElementById('schemeDetails').classList.remove('hidden');
            document.getElementById('schemeApplicationForm').classList.add('hidden');
            schemeModal.style.display = 'block';
            
            // Setup apply button in modal
            const applyNowModalBtn = document.querySelector('.apply-now-modal');
            if (applyNowModalBtn) {
                applyNowModalBtn.addEventListener('click', () => {
                    showApplicationForm(schemeName);
                });
            }
        });
    });
    
    // Apply buttons
    applyButtons.forEach(button => {
        button.addEventListener('click', () => {
            const schemeCard = button.closest('.scheme-card');
            const schemeName = schemeCard.querySelector('h3').textContent;
            showApplicationForm(schemeName);
        });
    });
}

// Show application form for a scheme
function showApplicationForm(schemeName) {
    // Check if user is logged in (in a real app, use Firebase Auth state)
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn.classList.contains('hidden')) {
        alert('Please login to apply for schemes.');
        document.getElementById('loginBtn').click();
        return;
    }
    
    const schemeModal = document.getElementById('schemeModal');
    const schemeDetails = document.getElementById('schemeDetails');
    const applicationForm = document.getElementById('schemeApplicationForm');
    
    // Update form title
    document.getElementById('schemeModalTitle').textContent = `Apply for ${schemeName}`;
    
    // Show application form, hide details
    schemeDetails.classList.add('hidden');
    applicationForm.classList.remove('hidden');
    
    // Pre-fill form if user data is available
    const profileName = document.getElementById('profileName').textContent;
    if (profileName) {
        document.getElementById('applicantName').value = profileName;
    }
    
    // Handle form submission
    const form = document.getElementById('applicationForm');
    form.onsubmit = function(e) {
        e.preventDefault();
        submitSchemeApplication(schemeName);
    };
    
    if (!schemeModal.style.display || schemeModal.style.display === 'none') {
        schemeModal.style.display = 'block';
    }
}

// Handle scheme application submission
function submitSchemeApplication(schemeName) {
    const name = document.getElementById('applicantName').value;
    const aadhaar = document.getElementById('applicantAadhaar').value;
    const landDetails = document.getElementById('landDetails').value;
    const bankAccount = document.getElementById('bankAccount').value;
    const ifscCode = document.getElementById('ifscCode').value;
    const termsAgreed = document.getElementById('termsAgree').checked;
    
    if (!name || !aadhaar || !landDetails || !bankAccount || !ifscCode) {
        alert('Please fill in all required fields.');
        return;
    }
    
    if (!termsAgreed) {
        alert('Please agree to the terms before submitting.');
        return;
    }
    
    if (aadhaar.length !== 12 || isNaN(Number(aadhaar))) {
        alert('Please enter a valid 12-digit Aadhaar number.');
        return;
    }
    
    // For demo purposes, show success and close modal
    alert(`Your application for ${schemeName} has been submitted successfully. You can track your application status in your dashboard.`);
    
    // Close modal
    document.getElementById('schemeModal').style.display = 'none';
    
    // Add application to user dashboard (for demo)
    const applicationsContainer = document.getElementById('applicationsContainer');
    if (applicationsContainer) {
        const newApplication = document.createElement('div');
        newApplication.className = 'application-card';
        newApplication.innerHTML = `
            <div class="application-header">
                <h4>${schemeName}</h4>
                <span class="application-status pending">Pending</span>
            </div>
            <div class="application-details">
                <p><strong>Application ID:</strong> APP-${Math.floor(Math.random() * 10000)}</p>
                <p><strong>Applied On:</strong> ${new Date().toLocaleDateString()}</p>
            </div>
        `;
        applicationsContainer.prepend(newApplication);
        
        // Show user dashboard if not already visible
        document.getElementById('userDashboard').classList.remove('hidden');
    }
}

// Setup crop detail buttons
function setupCropButtons() {
    const cropButtons = document.querySelectorAll('.crop-btn');
    
    cropButtons.forEach(button => {
        button.addEventListener('click', () => {
            const cropCard = button.closest('.crop-card');
            const cropName = cropCard.querySelector('h3').textContent;
            const cropSeason = cropCard.querySelectorAll('.detail-value')[0].textContent;
            const cropDuration = cropCard.querySelectorAll('.detail-value')[1].textContent;
            const cropSoil = cropCard.querySelectorAll('.detail-value')[2].textContent;
            
            // For demo, show an alert with crop details
            alert(`
                Crop: ${cropName}
                Season: ${cropSeason}
                Duration: ${cropDuration}
                Soil Type: ${cropSoil}
                
                In a full application, this would open a detailed modal with comprehensive information about ${cropName} cultivation practices, pest management, water requirements, and more.
            `);
        });
    });
}

// Setup scheme and crop filters
function setupFilters() {
    // Scheme search and filter
    const schemeSearch = document.getElementById('schemeSearch');
    const schemeFilter = document.getElementById('schemeFilter');
    const schemeCards = document.querySelectorAll('.scheme-card');
    
    if (schemeSearch && schemeFilter) {
        const filterSchemes = () => {
            const searchTerm = schemeSearch.value.toLowerCase();
            const filterValue = schemeFilter.value;
            
            schemeCards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                const category = card.querySelector('.scheme-category').classList[1]; // financial, irrigation, etc.
                
                const matchesSearch = title.includes(searchTerm);
                const matchesFilter = filterValue === 'all' || category === filterValue;
                
                if (matchesSearch && matchesFilter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        };
        
        schemeSearch.addEventListener('input', filterSchemes);
        schemeFilter.addEventListener('change', filterSchemes);
    }
    
    // Crop search and filter
    const cropSearch = document.getElementById('cropSearch');
    const seasonFilter = document.getElementById('seasonFilter');
    const cropCards = document.querySelectorAll('.crop-card');
    
    if (cropSearch && seasonFilter) {
        const filterCrops = () => {
            const searchTerm = cropSearch.value.toLowerCase();
            const filterValue = seasonFilter.value.toLowerCase();
            
            cropCards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                const season = card.querySelector('.detail-value').textContent.toLowerCase();
                
                const matchesSearch = title.includes(searchTerm);
                const matchesFilter = filterValue === 'all' || season.includes(filterValue);
                
                if (matchesSearch && matchesFilter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        };
        
        cropSearch.addEventListener('input', filterCrops);
        seasonFilter.addEventListener('change', filterCrops);
    }
}

// Setup dashboard tabs
function setupDashboardTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabContainer = button.parentElement;
            const targetTabId = button.dataset.tab;
            
            // Deactivate all tabs in this container
            tabContainer.querySelectorAll('.tab-btn').forEach(tab => {
                tab.classList.remove('active');
            });
            
            // Hide all tab content in this container's parent
            const tabContents = tabContainer.parentElement.querySelectorAll('.dashboard-tab');
            tabContents.forEach(content => {
                content.classList.remove('active');
            });
            
            // Activate current tab and content
            button.classList.add('active');
            document.getElementById(`${targetTabId}Tab`).classList.add('active');
        });
    });
}

// Setup admin action buttons
function setupAdminActionButtons() {
    // Add new scheme button
    const addSchemeBtn = document.getElementById('adminAddSchemeBtn');
    if (addSchemeBtn) {
        addSchemeBtn.addEventListener('click', () => {
            const adminSchemeModal = document.getElementById('adminSchemeModal');
            if (adminSchemeModal) {
                document.getElementById('adminSchemeFormTitle').textContent = 'Add New Scheme';
                document.getElementById('schemeForm').reset();
                adminSchemeModal.style.display = 'block';
            }
        });
    }
    
    // Add new crop button
    const addCropBtn = document.getElementById('adminAddCropBtn');
    if (addCropBtn) {
        addCropBtn.addEventListener('click', () => {
            const adminCropModal = document.getElementById('adminCropModal');
            if (adminCropModal) {
                document.getElementById('adminCropFormTitle').textContent = 'Add New Crop';
                document.getElementById('cropForm').reset();
                adminCropModal.style.display = 'block';
            }
        });
    }
    
    // Setup approve/reject application buttons
    const approveButtons = document.querySelectorAll('.approve-btn');
    const rejectButtons = document.querySelectorAll('.reject-btn');
    
    approveButtons.forEach(button => {
        button.addEventListener('click', () => {
            const applicationCard = button.closest('.application-card');
            const applicationId = applicationCard.querySelector('.application-details p:first-child').textContent;
            
            // For demo, update UI
            applicationCard.querySelector('.application-status').textContent = 'Approved';
            applicationCard.querySelector('.application-status').className = 'application-status approved';
            
            // Remove action buttons
            applicationCard.querySelector('.application-actions').innerHTML = '<p class="success-text">Application approved successfully</p>';
            
            alert(`Application has been approved.`);
        });
    });
    
    rejectButtons.forEach(button => {
        button.addEventListener('click', () => {
            const applicationCard = button.closest('.application-card');
            
            const reason = prompt('Please enter a reason for rejection:');
            if (reason) {
                // For demo, update UI
                applicationCard.querySelector('.application-status').textContent = 'Rejected';
                applicationCard.querySelector('.application-status').className = 'application-status rejected';
                
                // Remove action buttons
                applicationCard.querySelector('.application-actions').innerHTML = `
                    <p class="rejection-text">Application rejected</p>
                    <p class="rejection-reason">Reason: ${reason}</p>
                `;
                
                alert(`Application has been rejected.`);
            }
        });
    });
}