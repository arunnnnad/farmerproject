// Firebase Configuration
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Firebase
    const firebaseConfig = {
        // In a real application, you would add your Firebase configuration here
        // This is a placeholder configuration for demonstration purposes
        apiKey: "YOUR_API_KEY",
        authDomain: "farmer-schemes.firebaseapp.com",
        projectId: "farmer-schemes",
        storageBucket: "farmer-schemes.appspot.com",
        messagingSenderId: "123456789012",
        appId: "1:123456789012:web:abcdef1234567890"
    };

    // Initialize Firebase app
    firebase.initializeApp(firebaseConfig);

    console.log('Firebase initialized');

    // Reference to Firebase services
    const auth = firebase.auth();
    const db = firebase.firestore();
    const storage = firebase.storage();

    // Handle login with Firebase
    const loginSubmitBtn = document.getElementById('loginSubmit');
    if (loginSubmitBtn) {
        loginSubmitBtn.addEventListener('click', function() {
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            const isAdmin = document.getElementById('adminRadio').checked;

            if (!email || !password) {
                alert('Please enter your email and password.');
                return;
            }

            // For demo purposes, we'll use local handling instead of actual Firebase
            // In a real app, you would use Firebase authentication:
            // auth.signInWithEmailAndPassword(email, password)
            //     .then((userCredential) => {
            //         // Check if user is admin
            //         db.collection('users').doc(userCredential.user.uid).get()
            //             .then((doc) => {
            //                 if (doc.exists && doc.data().role === 'admin') {
            //                     // Admin login
            //                 } else {
            //                     // Regular user login
            //                 }
            //             });
            //     })
            //     .catch((error) => {
            //         alert(`Login failed: ${error.message}`);
            //     });

            // Demo login implementation
            const userType = isAdmin ? 'admin' : 'user';
            const userName = isAdmin ? 'Admin User' : 'Farmer User';
            simulateSuccessfulLogin(userName, email, userType);
        });
    }

    // Handle registration with Firebase
    const registerSubmitBtn = document.getElementById('registerSubmit');
    if (registerSubmitBtn) {
        registerSubmitBtn.addEventListener('click', function() {
            const name = document.getElementById('registerName').value;
            const email = document.getElementById('registerEmail').value;
            const password = document.getElementById('registerPassword').value;
            const phone = document.getElementById('registerPhone').value;
            const address = document.getElementById('registerAddress').value;

            if (!name || !email || !password) {
                alert('Please fill in all required fields.');
                return;
            }

            // For demo purposes, we'll use local handling instead of actual Firebase
            // In a real app, you would use Firebase authentication:
            // auth.createUserWithEmailAndPassword(email, password)
            //     .then((userCredential) => {
            //         // Store additional user data in Firestore
            //         return db.collection('users').doc(userCredential.user.uid).set({
            //             name: name,
            //             email: email,
            //             phone: phone,
            //             address: address,
            //             role: 'user',
            //             createdAt: firebase.firestore.FieldValue.serverTimestamp()
            //         });
            //     })
            //     .then(() => {
            //         alert('Registration successful! Please login with your credentials.');
            //         document.getElementById('registerForm').classList.add('hidden');
            //         document.getElementById('loginForm').classList.remove('hidden');
            //     })
            //     .catch((error) => {
            //         alert(`Registration failed: ${error.message}`);
            //     });

            // Demo registration implementation
            alert('Registration successful! Please login with your credentials.');
            document.getElementById('registerForm').classList.add('hidden');
            document.getElementById('loginForm').classList.remove('hidden');
        });
    }

    // Handle scheme application submission
    const applicationForm = document.getElementById('applicationForm');
    if (applicationForm) {
        applicationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const schemeName = document.getElementById('schemeModalTitle').textContent.replace('Apply for ', '');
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
            
            // For demo purposes, we'll use local handling instead of actual Firebase
            // In a real app, you would store the application data in Firestore:
            // db.collection('applications').add({
            //     schemeName: schemeName,
            //     applicantName: name,
            //     aadhaarNumber: aadhaar,
            //     landDetails: landDetails,
            //     bankAccount: bankAccount,
            //     ifscCode: ifscCode,
            //     status: 'pending',
            //     userId: auth.currentUser.uid,
            //     createdAt: firebase.firestore.FieldValue.serverTimestamp()
            // })
            // .then((docRef) => {
            //     alert(`Your application for ${schemeName} has been submitted successfully. Application ID: ${docRef.id}`);
            //     document.getElementById('schemeModal').style.display = 'none';
            //     // Add to user dashboard
            // })
            // .catch((error) => {
            //     alert(`Error submitting application: ${error.message}`);
            // });

            // Demo implementation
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
        });
    }

    // Handle contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('contactName').value;
            const email = document.getElementById('contactEmail').value;
            const subject = document.getElementById('contactSubject').value;
            const message = document.getElementById('contactMessage').value;
            
            if (!name || !email || !subject || !message) {
                alert('Please fill in all fields.');
                return;
            }
            
            // For demo purposes, we'll just show an alert
            // In a real app, you would store this in Firestore:
            // db.collection('contacts').add({
            //     name: name,
            //     email: email,
            //     subject: subject,
            //     message: message,
            //     createdAt: firebase.firestore.FieldValue.serverTimestamp()
            // })
            // .then(() => {
            //     alert('Your message has been sent successfully. We will get back to you soon.');
            //     contactForm.reset();
            // })
            // .catch((error) => {
            //     alert(`Error sending message: ${error.message}`);
            // });

            alert('Your message has been sent successfully. We will get back to you soon.');
            contactForm.reset();
        });
    }

    // Admin scheme form submission
    const schemeForm = document.getElementById('schemeForm');
    if (schemeForm) {
        schemeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const schemeName = document.getElementById('schemeName').value;
            const schemeCategory = document.getElementById('schemeCategory').value;
            const schemeDescription = document.getElementById('schemeDescription').value;
            const schemeEligibility = document.getElementById('schemeEligibility').value;
            const schemeBenefits = document.getElementById('schemeBenefits').value;
            const schemeDocuments = document.getElementById('schemeDocuments').value;
            
            if (!schemeName || !schemeDescription || !schemeEligibility || !schemeBenefits) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // For demo purposes, we'll add to the UI without Firebase
            // In a real app, you would store this in Firestore:
            // db.collection('schemes').add({
            //     name: schemeName,
            //     category: schemeCategory,
            //     description: schemeDescription,
            //     eligibility: schemeEligibility,
            //     benefits: schemeBenefits,
            //     requiredDocuments: schemeDocuments,
            //     createdAt: firebase.firestore.FieldValue.serverTimestamp()
            // })
            // .then(() => {
            //     alert('Scheme added successfully!');
            //     // Add to UI
            // })
            // .catch((error) => {
            //     alert(`Error adding scheme: ${error.message}`);
            // });

            // Add new scheme card to UI for demo
            const schemesContainer = document.getElementById('schemesContainer');
            if (schemesContainer) {
                const newScheme = document.createElement('div');
                newScheme.className = 'scheme-card';
                newScheme.innerHTML = `
                    <div class="scheme-header">
                        <h3>${schemeName}</h3>
                        <span class="scheme-category ${schemeCategory}">${schemeCategory.charAt(0).toUpperCase() + schemeCategory.slice(1)}</span>
                    </div>
                    <div class="scheme-content">
                        <p>${schemeDescription}</p>
                        <div class="scheme-details">
                            <div class="detail-item">
                                <span class="detail-label">Eligibility:</span>
                                <span class="detail-value">${schemeEligibility}</span>
                            </div>
                            <div class="detail-item">
                                <span class="detail-label">Benefits:</span>
                                <span class="detail-value">${schemeBenefits}</span>
                            </div>
                        </div>
                    </div>
                    <div class="scheme-footer">
                        <button class="btn scheme-btn view-details-btn">View Details</button>
                        <button class="btn scheme-btn apply-btn">Apply Now</button>
                    </div>
                `;
                schemesContainer.prepend(newScheme);
                
                // Setup buttons for the new card
                setupSchemeButtons();
                
                // Close modal and reset form
                document.getElementById('adminSchemeModal').style.display = 'none';
                schemeForm.reset();
                
                alert('Scheme added successfully!');
            }
        });
    }

    // Admin crop form submission
    const cropForm = document.getElementById('cropForm');
    if (cropForm) {
        cropForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const cropName = document.getElementById('cropName').value;
            const cropSeason = document.getElementById('cropSeason').value;
            const cropDuration = document.getElementById('cropDuration').value;
            const cropSoilType = document.getElementById('cropSoilType').value;
            const cropWaterRequirement = document.getElementById('cropWaterRequirement').value;
            const cropFertilizerRequirement = document.getElementById('cropFertilizerRequirement').value;
            const cropImage = document.getElementById('cropImage').value;
            const cropDescription = document.getElementById('cropDescription').value;
            
            if (!cropName || !cropDuration || !cropSoilType || !cropImage) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // For demo purposes, we'll add to the UI without Firebase
            // In a real app, you would store this in Firestore:
            // db.collection('crops').add({
            //     name: cropName,
            //     season: cropSeason,
            //     duration: cropDuration,
            //     soilType: cropSoilType,
            //     waterRequirement: cropWaterRequirement,
            //     fertilizerRequirement: cropFertilizerRequirement,
            //     imageUrl: cropImage,
            //     description: cropDescription,
            //     createdAt: firebase.firestore.FieldValue.serverTimestamp()
            // })
            // .then(() => {
            //     alert('Crop added successfully!');
            //     // Add to UI
            // })
            // .catch((error) => {
            //     alert(`Error adding crop: ${error.message}`);
            // });

            // Add new crop card to UI for demo
            const cropsContainer = document.getElementById('cropsContainer');
            if (cropsContainer) {
                const newCrop = document.createElement('div');
                newCrop.className = 'crop-card';
                newCrop.innerHTML = `
                    <div class="crop-image">
                        <img src="${cropImage || 'https://via.placeholder.com/300x200?text=Crop+Image'}" alt="${cropName}">
                    </div>
                    <div class="crop-content">
                        <h3>${cropName}</h3>
                        <div class="crop-details">
                            <div class="detail-item">
                                <span class="detail-label">Season:</span>
                                <span class="detail-value">${document.getElementById('cropSeason').options[document.getElementById('cropSeason').selectedIndex].text}</span>
                            </div>
                            <div class="detail-item">
                                <span class="detail-label">Duration:</span>
                                <span class="detail-value">${cropDuration} days</span>
                            </div>
                            <div class="detail-item">
                                <span class="detail-label">Soil Type:</span>
                                <span class="detail-value">${cropSoilType}</span>
                            </div>
                        </div>
                        <button class="btn crop-btn">View Details</button>
                    </div>
                `;
                cropsContainer.prepend(newCrop);
                
                // Setup buttons for the new card
                setupCropButtons();
                
                // Close modal and reset form
                document.getElementById('adminCropModal').style.display = 'none';
                cropForm.reset();
                
                alert('Crop added successfully!');
            }
        });
    }

    // Function to approve applications (admin only)
    const approveButtons = document.querySelectorAll('.approve-btn');
    approveButtons.forEach(button => {
        button.addEventListener('click', function() {
            const applicationCard = button.closest('.application-card');
            
            // In a real app, you would update the status in Firestore:
            // const applicationId = /* get application ID */;
            // db.collection('applications').doc(applicationId).update({
            //     status: 'approved',
            //     approvedAt: firebase.firestore.FieldValue.serverTimestamp(),
            //     approvedBy: auth.currentUser.uid
            // })
            // .then(() => {
            //     // Update UI
            // })
            // .catch((error) => {
            //     alert(`Error approving application: ${error.message}`);
            // });
            
            // For demo, update UI
            applicationCard.querySelector('.application-status').textContent = 'Approved';
            applicationCard.querySelector('.application-status').className = 'application-status approved';
            
            // Remove action buttons
            applicationCard.querySelector('.application-actions').innerHTML = '<p class="success-text">Application approved successfully</p>';
            
            alert('Application has been approved.');
        });
    });

    // Function to reject applications (admin only)
    const rejectButtons = document.querySelectorAll('.reject-btn');
    rejectButtons.forEach(button => {
        button.addEventListener('click', function() {
            const applicationCard = button.closest('.application-card');
            
            const reason = prompt('Please enter a reason for rejection:');
            if (reason) {
                // In a real app, you would update the status in Firestore:
                // const applicationId = /* get application ID */;
                // db.collection('applications').doc(applicationId).update({
                //     status: 'rejected',
                //     rejectionReason: reason,
                //     rejectedAt: firebase.firestore.FieldValue.serverTimestamp(),
                //     rejectedBy: auth.currentUser.uid
                // })
                // .then(() => {
                //     // Update UI
                // })
                // .catch((error) => {
                //     alert(`Error rejecting application: ${error.message}`);
                // });
                
                // For demo, update UI
                applicationCard.querySelector('.application-status').textContent = 'Rejected';
                applicationCard.querySelector('.application-status').className = 'application-status rejected';
                
                // Remove action buttons
                applicationCard.querySelector('.application-actions').innerHTML = `
                    <p class="rejection-text">Application rejected</p>
                    <p class="rejection-reason">Reason: ${reason}</p>
                `;
                
                alert('Application has been rejected.');
            }
        });
    });
});

// These functions are defined outside to be accessible from script.js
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
}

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
    
    if (!schemeModal.style.display || schemeModal.style.display === 'none') {
        schemeModal.style.display = 'block';
    }
}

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