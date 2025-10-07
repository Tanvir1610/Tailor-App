let currentPage = 'home';
let isAuthenticated = false;
let userName = '';

// Initialize
function init() {
    checkAuth();
    navigateTo('home');
}

// Check Authentication
function checkAuth() {
    const storedAuth = localStorage.getItem('isAuthenticated');
    const storedName = localStorage.getItem('userName');

    if (storedAuth === 'true' && storedName) {
        isAuthenticated = true;
        userName = storedName;
        updateAuthUI();
    }
}

// Update Auth UI
function updateAuthUI() {
    const loginBtn = document.getElementById('loginBtn');
    const dashboardBtn = document.getElementById('dashboardBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const mobileLoginBtn = document.getElementById('mobileLoginBtn');
    const mobileDashboardBtn = document.getElementById('mobileDashboardBtn');
    const mobileLogoutBtn = document.getElementById('mobileLogoutBtn');

    if (isAuthenticated) {
        loginBtn.classList.add('hidden');
        dashboardBtn.classList.remove('hidden');
        logoutBtn.classList.remove('hidden');
        mobileLoginBtn.classList.add('hidden');
        mobileDashboardBtn.classList.remove('hidden');
        mobileLogoutBtn.classList.remove('hidden');
    } else {
        loginBtn.classList.remove('hidden');
        dashboardBtn.classList.add('hidden');
        logoutBtn.classList.add('hidden');
        mobileLoginBtn.classList.remove('hidden');
        mobileDashboardBtn.classList.add('hidden');
        mobileLogoutBtn.classList.add('hidden');
    }
}

// Logout
function logout() {
    isAuthenticated = false;
    userName = '';
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userName');
    updateAuthUI();
    navigateTo('home');
}

// Toggle Mobile Menu
function toggleMobileMenu() {
    const mobileNav = document.getElementById('mobileNav');
    mobileNav.classList.toggle('active');
}

// Navigation
function navigateTo(page) {
    currentPage = page;

    // Close mobile menu
    document.getElementById('mobileNav').classList.remove('active');

    // Update active nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Render page
    renderPage(page);
}

// Render Page
function renderPage(page) {
    const mainContent = document.getElementById('mainContent');

    switch (page) {
        case 'home':
            mainContent.innerHTML = getHomePage();
            break;
        case 'services':
            mainContent.innerHTML = getServicesPage();
            break;
        case 'booking':
            mainContent.innerHTML = getBookingPage();
            break;
        case 'gallery':
            mainContent.innerHTML = getGalleryPage();
            setTimeout(() => initGalleryFilters(), 0);
            break;
        case 'reviews':
            mainContent.innerHTML = getReviewsPage();
            break;
        case 'contact':
            mainContent.innerHTML = getContactPage();
            break;
        case 'dashboard':
            if (!isAuthenticated) {
                navigateTo('login');
                return;
            }
            mainContent.innerHTML = getDashboardPage();
            setTimeout(() => initDashboard(), 0);
            break;
        case 'login':
            mainContent.innerHTML = getLoginPage();
            break;
        default:
            mainContent.innerHTML = getHomePage();
    }
}

// Home Page
function getHomePage() {
    return `
                <div class="hero-section">
                    <div class="container hero-content">
                        <h1 class="hero-title">Welcome to Krishna Ladies Tailor</h1>
                        <p class="hero-subtitle">Where Tradition Meets Modern Design</p>
                        <p class="hero-description">
                            Experience the art of bespoke tailoring with our expert craftsmen. From traditional chaniya cholis
                            to contemporary designer blouses, we bring your vision to life with precision and elegance.
                        </p>
                        <button class="btn-primary" style="padding: 1rem 2rem; font-size: 1.125rem;" onclick="navigateTo('booking')">
                            Book an Appointment
                        </button>
                    </div>
                </div>

                <div class="section">
                    <div class="container">
                        <h2 class="section-title">Our Specialties</h2>
                        <p class="section-subtitle">
                            Discover our range of tailoring services crafted with love and attention to detail
                        </p>

                        <div class="grid grid-3">
                            <div class="card">
                                <div class="card-image">
                                    <img src="images/Chaniya Choli.jpg" alt="Chaniya Choli">
                                    <div style="position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.5), transparent);"></div>
                                </div>
                                <div class="card-content">
                                    <h3 class="card-title">Chaniya Choli</h3>
                                    <p style="color: #6b7280; margin-bottom: 1rem;">Traditional & Designer Collections</p>
                                    <button class="btn-secondary" onclick="navigateTo('services')">View Details →</button>
                                </div>
                            </div>

                            <div class="card">
                                <div class="card-image">
                                    <img src="images/Blouse1.jpeg" alt="Designer Blouses">
                                </div>
                                <div class="card-content">
                                    <h3 class="card-title">Designer Blouses</h3>
                                    <p style="color: #6b7280; margin-bottom: 1rem;">Custom Fitted & Embroidered</p>
                                    <button class="btn-secondary" onclick="navigateTo('services')">View Details →</button>
                                </div>
                            </div>

                            <div class="card">
                                <div class="card-image">
                                    <img src="images/Custom Dress.jpg" alt="Custom Dresses">
                                </div>
                                <div class="card-content">
                                    <h3 class="card-title">Custom Dresses</h3>
                                    <p style="color: #6b7280; margin-bottom: 1rem;">Made to Your Measurements</p>
                                    <button class="btn-secondary" onclick="navigateTo('services')">View Details →</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="section">
                    <div class="container">
                        <div style="background: linear-gradient(to right, var(--pink-50), var(--lavender-50)); border-radius: 1.5rem; padding: 3rem; text-align: center; border: 1px solid var(--pink-200);">
                            <h2 style="font-size: 2rem; color: var(--rose-gold); margin-bottom: 1rem;">Special Navratri Offer</h2>
                            <p style="color: #374151; margin-bottom: 1.5rem; font-size: 1.125rem;">
                                Get 15% off on all Chaniya Choli orders this season!
                            </p>
                            <button class="btn-secondary" onclick="navigateTo('booking')">Book Now & Save</button>
                        </div>
                    </div>
                </div>
            `;
}

// Services Page
function getServicesPage() {
    const services = [
        {
            name: 'Designer Blouse Stitching',
            description: 'Custom-fitted blouses with intricate designs and embroidery work',
            price: 650,
            time: '3-5 days',
            features: ['Custom fitting', 'Designer patterns', 'Premium fabrics', 'Embroidery options']
        },
        {
            name: 'Chaniya Choli Complete Set',
            description: 'Traditional & modern chaniya choli sets for all occasions',
            price: 2500,
            time: '7-10 days',
            features: ['Full customization', 'Mirror work', 'Gota patti', 'Embellishments']
        },
        {
            name: 'Dress Alteration',
            description: 'Professional alterations for perfect fit and comfort',
            price: 300,
            time: '2-3 days',
            features: ['Size adjustments', 'Length modifications', 'Fitting corrections', 'Quick service']
        },
        {
            name: 'Saree Blouse Design',
            description: 'Elegant blouse designs to complement your saree',
            price: 550,
            time: '3-4 days',
            features: ['Back neck designs', 'Sleeve patterns', 'Modern cuts', 'Traditional styles']
        },
        {
            name: 'Suit & Kurta Stitching',
            description: 'Comfortable and stylish suits and kurtas',
            price: 800,
            time: '5-7 days',
            features: ['Palazzo options', 'Dupatta styling', 'Embroidery work', 'Custom designs']
        },
        {
            name: 'Bridal & Party Wear',
            description: 'Exclusive designs for your special occasions',
            price: 5000,
            time: '15-20 days',
            features: ['Consultation included', 'Premium materials', 'Hand embroidery', 'Custom fitting trials']
        }
    ];

    return `
                <div style="background: linear-gradient(to right, var(--pink-50), var(--lavender-50)); border-bottom: 1px solid var(--pink-200); padding: 3rem 1rem; text-align: center;">
                    <div class="container">
                        <h1 style="font-size: 3rem; color: var(--rose-gold); margin-bottom: 1rem;">Our Services</h1>
                        <p style="color: #6b7280; max-width: 48rem; margin: 0 auto;">
                            Expert tailoring services tailored to your needs and style preferences
                        </p>
                    </div>
                </div>

                <div class="section">
                    <div class="container">
                        <div class="grid grid-3">
                            ${services.map(service => `
                                <div class="service-card">
                                    <div class="service-header">
                                        <h3 style="font-size: 1.5rem; color: var(--rose-gold); margin-bottom: 0.5rem;">${service.name}</h3>
                                    </div>
                                    <div style="padding: 1.5rem;">
                                        <p style="color: #6b7280; margin-bottom: 1rem;">${service.description}</p>
                                        <div style="display: flex; gap: 1.5rem; margin-bottom: 1rem; font-size: 0.875rem;">
                                            <div style="color: var(--rose-gold); font-weight: 600;">₹${service.price}+</div>
                                            <div style="color: #6b7280;">⏱️ ${service.time}</div>
                                        </div>
                                        <div style="margin-bottom: 1.5rem;">
                                            ${service.features.map(feature => `
                                                <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem; font-size: 0.875rem; color: #6b7280;">
                                                    <div style="width: 6px; height: 6px; background: var(--rose-gold); border-radius: 50%;"></div>
                                                    <span>${feature}</span>
                                                </div>
                                            `).join('')}
                                        </div>
                                        <button class="btn-primary" style="width: 100%;" onclick="navigateTo('booking')">Book Service</button>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;
}

// Booking Page
function getBookingPage() {
    return `
                <div style="background: linear-gradient(to right, var(--pink-50), var(--lavender-50)); border-bottom: 1px solid var(--pink-200); padding: 3rem 1rem; text-align: center;">
                    <div class="container">
                        <h1 style="font-size: 3rem; color: var(--rose-gold); margin-bottom: 1rem;">Book an Appointment</h1>
                        <p style="color: #6b7280; max-width: 48rem; margin: 0 auto;">
                            Fill out the form below and we'll get back to you to confirm your booking
                        </p>
                    </div>
                </div>

                <div class="section">
                    <div class="container">
                        <div style="max-width: 48rem; margin: 0 auto;">
                            <div style="background: white; border-radius: 1.5rem; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1); border: 1px solid var(--pink-200); padding: 3rem;">
                                <form onsubmit="handleBookingSubmit(event)">
                                    <div class="form-group">
                                        <label class="form-label">👤 Full Name *</label>
                                        <input type="text" class="form-input" id="bookingName" required placeholder="Enter your full name">
                                    </div>

                                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem;">
                                        <div class="form-group">
                                            <label class="form-label">✉️ Email Address *</label>
                                            <input type="email" class="form-input" id="bookingEmail" required placeholder="your.email@example.com">
                                        </div>

                                        <div class="form-group">
                                            <label class="form-label">📞 Contact Number *</label>
                                            <input type="tel" class="form-input" id="bookingContact" required placeholder="+91 98765 43210">
                                        </div>
                                    </div>

                                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem;">
                                        <div class="form-group">
                                            <label class="form-label">📅 Preferred Date *</label>
                                            <input type="date" class="form-input" id="bookingDate" required min="${new Date().toISOString().split('T')[0]}">
                                        </div>

                                        <div class="form-group">
                                            <label class="form-label">⏱️ Service Type *</label>
                                            <select class="form-select" id="bookingService" required>
                                                <option value="">Select a service</option>
                                                <option>Designer Blouse Stitching</option>
                                                <option>Chaniya Choli Complete Set</option>
                                                <option>Dress Alteration</option>
                                                <option>Saree Blouse Design</option>
                                                <option>Suit & Kurta Stitching</option>
                                                <option>Bridal & Party Wear</option>
                                                <option>Other (Please Specify)</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div class="form-group">
                                        <label class="form-label">�� Additional Details</label>
                                        <textarea class="form-textarea" id="bookingDescription" rows="5" placeholder="Tell us about your requirements, preferred colors, design ideas, or any special requests..."></textarea>
                                    </div>

                                    <button type="submit" class="btn-primary" style="width: 100%; padding: 1rem 2rem; font-size: 1.125rem;">
                                        Book Appointment
                                    </button>

                                    <p style="text-align: center; font-size: 0.875rem; color: #9ca3af; margin-top: 1rem;">
                                        By submitting this form, you agree to our terms and conditions
                                    </p>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            `;
}

// Handle Booking Submit
function handleBookingSubmit(event) {
    event.preventDefault();

    const name = document.getElementById('bookingName').value;
    const email = document.getElementById('bookingEmail').value;
    const contact = document.getElementById('bookingContact').value;
    const date = document.getElementById('bookingDate').value;
    const service = document.getElementById('bookingService').value;
    const description = document.getElementById('bookingDescription').value;

    // Show success message
    document.getElementById('mainContent').innerHTML = `
                <div class="section" style="min-height: 80vh; display: flex; align-items: center; justify-content: center;">
                    <div class="container">
                        <div class="success-message" style="max-width: 32rem; margin: 0 auto;">
                            <div class="success-icon">✓</div>
                            <h2 style="font-size: 2rem; color: var(--rose-gold); margin-bottom: 1rem;">Booking Confirmed!</h2>
                            <p style="color: #6b7280; margin-bottom: 1.5rem;">
                                Thank you for choosing Krishna Ladies Tailor. We have received your booking request.
                            </p>
                            <p style="font-size: 0.875rem; color: #6b7280; margin-bottom: 2rem;">
                                We will contact you shortly at <strong>${contact}</strong> to confirm your appointment.
                            </p>
                            <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                                <button class="btn-primary" style="width: 100%;" onclick="navigateTo('home')">Back to Home</button>
                                <button class="btn-secondary" style="width: 100%;" onclick="navigateTo('booking')">Book Another Appointment</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
}

// Gallery Page
function getGalleryPage() {
    return `
                <div style="background: linear-gradient(to right, var(--pink-50), var(--lavender-50)); border-bottom: 1px solid var(--pink-200); padding: 3rem 1rem; text-align: center;">
                    <div class="container">
                        <h1 style="font-size: 3rem; color: var(--rose-gold); margin-bottom: 1rem;">Our Gallery</h1>
                        <p style="color: #6b7280; max-width: 48rem; margin: 0 auto;">
                            Browse through our collection of beautifully crafted designs
                        </p>
                    </div>
                </div>

                <div class="section">
                    <div class="container">
                        <div style="display: flex; align-items: center; justify-content: center; gap: 0.75rem; margin-bottom: 3rem; flex-wrap: wrap;">
                            <span style="color: #374151; font-weight: 600;">Filter by:</span>
                            <button class="filter-btn active" data-category="all">All</button>
                            <button class="filter-btn" data-category="blouses">Blouses</button>
                            <button class="filter-btn" data-category="chaniya choli">Chaniya Choli</button>
                            <button class="filter-btn" data-category="dresses">Dresses</button>
                            <button class="filter-btn" data-category="bridal">Bridal</button>
                            <button class="filter-btn" data-category="party wear">Party Wear</button>
                        </div>

                        <div class="grid grid-3" id="galleryGrid">
                            <div class="gallery-item" data-category="blouses">
                                <img src="images/Blouses2.jpg" alt="Floral Embroidered Blouse">
                                <div class="gallery-overlay">
                                    <div class="gallery-caption">
                                        <h3>Floral Embroidered Blouse</h3>
                                        <span style="background: rgba(183, 110, 121, 0.8); padding: 0.25rem 1rem; border-radius: 9999px; font-size: 0.875rem;">Blouses</span>
                                    </div>
                                </div>
                            </div>

                            <div class="gallery-item" data-category="chaniya choli">
                                <img src="images/Mirror Work art.jpg" alt="Mirror Work Chaniya Choli">
                                <div class="gallery-overlay">
                                    <div class="gallery-caption">
                                        <h3>Mirror Work Chaniya Choli</h3>
                                        <span style="background: rgba(183, 110, 121, 0.8); padding: 0.25rem 1rem; border-radius: 9999px; font-size: 0.875rem;">Chaniya Choli</span>
                                    </div>
                                </div>
                            </div>

                            <div class="gallery-item" data-category="dresses">
                                <img src="images/Elegant.jpg" alt="Elegant Party Dress">
                                <div class="gallery-overlay">
                                    <div class="gallery-caption">
                                        <h3>Elegant Party Dress</h3>
                                        <span style="background: rgba(183, 110, 121, 0.8); padding: 0.25rem 1rem; border-radius: 9999px; font-size: 0.875rem;">Dresses</span>
                                    </div>
                                </div>
                            </div>

                            <div class="gallery-item" data-category="blouses">
                                <img src="images/Designer.webp" alt="Designer Saree Blouse">
                                <div class="gallery-overlay">
                                    <div class="gallery-caption">
                                        <h3>Designer Saree Blouse</h3>
                                        <span style="background: rgba(183, 110, 121, 0.8); padding: 0.25rem 1rem; border-radius: 9999px; font-size: 0.875rem;">Blouses</span>
                                    </div>
                                </div>
                            </div>

                            <div class="gallery-item" data-category="chaniya choli">
                                <img src="images/Chaniya Choli(1).jpg" alt="Traditional Chaniya Choli">
                                <div class="gallery-overlay">
                                    <div class="gallery-caption">
                                        <h3>Traditional Chaniya Choli</h3>
                                        <span style="background: rgba(183, 110, 121, 0.8); padding: 0.25rem 1rem; border-radius: 9999px; font-size: 0.875rem;">Chaniya Choli</span>
                                    </div>
                                </div>
                            </div>

                            <div class="gallery-item" data-category="bridal">
                                <img src="images/Bridal.jpg" alt="Bridal Lehenga">
                                <div class="gallery-overlay">
                                    <div class="gallery-caption">
                                        <h3>Bridal Lehenga</h3>
                                        <span style="background: rgba(183, 110, 121, 0.8); padding: 0.25rem 1rem; border-radius: 9999px; font-size: 0.875rem;">Bridal</span>
                                    </div>
                                </div>
                            </div>

                            <div class="gallery-item" data-category="blouses">
                                <img src="images/Golden Blouse.png" alt="Golden Work Blouse">
                                <div class="gallery-overlay">
                                    <div class="gallery-caption">
                                        <h3>Golden Work Blouse</h3>
                                        <span style="background: rgba(183, 110, 121, 0.8); padding: 0.25rem 1rem; border-radius: 9999px; font-size: 0.875rem;">Blouses</span>
                                    </div>
                                </div>
                            </div>

                            <div class="gallery-item" data-category="party wear">
                                <img src="images/Pretty.jpg" alt="Party Wear Gown">
                                <div class="gallery-overlay">
                                    <div class="gallery-caption">
                                        <h3>Party Wear Gown</h3>
                                        <span style="background: rgba(183, 110, 121, 0.8); padding: 0.25rem 1rem; border-radius: 9999px; font-size: 0.875rem;">Party Wear</span>
                                    </div>
                                </div>
                            </div>

                            <div class="gallery-item" data-category="chaniya choli">
                                <img src="images/Chaniya Choli.jpg" alt="Navratri Special Design">
                                <div class="gallery-overlay">
                                    <div class="gallery-caption">
                                        <h3>Navratri Special Design</h3>
                                        <span style="background: rgba(183, 110, 121, 0.8); padding: 0.25rem 1rem; border-radius: 9999px; font-size: 0.875rem;">Chaniya Choli</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
}

// Initialize Gallery Filters
function initGalleryFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            const category = this.getAttribute('data-category');

            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            // Filter items
            galleryItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// Reviews Page
function getReviewsPage() {
    return `
                <div style="background: linear-gradient(to right, var(--pink-50), var(--lavender-50)); border-bottom: 1px solid var(--pink-200); padding: 3rem 1rem; text-align: center;">
                    <div class="container">
                        <h1 style="font-size: 3rem; color: var(--rose-gold); margin-bottom: 1rem;">Customer Reviews</h1>
                        <p style="color: #6b7280; max-width: 48rem; margin: 0 auto 1.5rem;">
                            See what our happy customers have to say about us
                        </p>
                        <div style="display: flex; align-items: center; justify-content: center; gap: 0.75rem;">
                            <div class="stars">
                                <span>★★★★★</span>
                            </div>
                            <span style="font-size: 1.5rem; font-weight: 600; color: var(--rose-gold);">4.8</span>
                            <span style="color: #6b7280;">(6 reviews)</span>
                        </div>
                    </div>
                </div>

                <div class="section">
                    <div class="container">
                        <div style="display: grid; grid-template-columns: 1fr; gap: 1.5rem; max-width: 64rem; margin: 0 auto;">
                            <div class="review-card">
                                <div style="display: flex; gap: 1rem;">
                                    <div style="background: linear-gradient(to bottom right, var(--pink-100), var(--lavender-50)); border-radius: 50%; padding: 0.75rem; flex-shrink: 0;">
                                        👤
                                    </div>
                                    <div style="flex: 1;">
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                                            <div>
                                                <h3 style="font-weight: 600; color: #1f2937;">Priya Sharma</h3>
                                                <p style="font-size: 0.875rem; color: #9ca3af;">2025-09-28</p>
                                            </div>
                                            <div class="stars">★★★★★</div>
                                        </div>
                                        <p style="color: #374151;">Excellent work! The blouse fitting was perfect and the embroidery was beautiful. Highly recommend Krishna Ladies Tailor!</p>
                                    </div>
                                </div>
                            </div>

                            <div class="review-card">
                                <div style="display: flex; gap: 1rem;">
                                    <div style="background: linear-gradient(to bottom right, var(--pink-100), var(--lavender-50)); border-radius: 50%; padding: 0.75rem; flex-shrink: 0;">
                                        👤
                                    </div>
                                    <div style="flex: 1;">
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                                            <div>
                                                <h3 style="font-weight: 600; color: #1f2937;">Anjali Patel</h3>
                                                <p style="font-size: 0.875rem; color: #9ca3af;">2025-09-25</p>
                                            </div>
                                            <div class="stars">★★★★★</div>
                                        </div>
                                        <p style="color: #374151;">Got my chaniya choli stitched for Navratri. The work quality and attention to detail is amazing. Will definitely come back!</p>
                                    </div>
                                </div>
                            </div>

                            <div class="review-card">
                                <div style="display: flex; gap: 1rem;">
                                    <div style="background: linear-gradient(to bottom right, var(--pink-100), var(--lavender-50)); border-radius: 50%; padding: 0.75rem; flex-shrink: 0;">
                                        👤
                                    </div>
                                    <div style="flex: 1;">
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                                            <div>
                                                <h3 style="font-weight: 600; color: #1f2937;">Meera Desai</h3>
                                                <p style="font-size: 0.875rem; color: #9ca3af;">2025-09-20</p>
                                            </div>
                                            <div class="stars">★★★★☆</div>
                                        </div>
                                        <p style="color: #374151;">Very professional service and beautiful designs. The staff is friendly and understanding. Great experience overall.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
}

// Contact Page
function getContactPage() {
    return `
                <div style="background: linear-gradient(to right, var(--pink-50), var(--lavender-50)); border-bottom: 1px solid var(--pink-200); padding: 3rem 1rem; text-align: center;">
                    <div class="container">
                        <h1 style="font-size: 3rem; color: var(--rose-gold); margin-bottom: 1rem;">Contact Us</h1>
                        <p style="color: #6b7280; max-width: 48rem; margin: 0 auto;">
                            Get in touch with us for any queries or to schedule an appointment
                        </p>
                    </div>
                </div>

                <div class="section">
                    <div class="container">
                        <div class="grid grid-2">
                            <div>
                                <h2 style="font-size: 2rem; color: var(--rose-gold); margin-bottom: 2rem;">About Krishna Ladies Tailor</h2>
                                <div style="margin-bottom: 2rem; color: #374151; line-height: 1.8;">
                                    <p style="margin-bottom: 1.5rem;">
                                        Welcome to Krishna Ladies Tailor, where tradition meets modern design. For over 15 years, we have been
                                        serving our customers with dedication, precision, and a passion for creating beautiful garments.
                                    </p>
                                    <p style="margin-bottom: 1.5rem;">
                                        Our expert team specializes in traditional Indian wear, including chaniya cholis, designer blouses,
                                        and custom dresses. Each piece is crafted with meticulous attention to detail, ensuring the perfect
                                        fit and finish.
                                    </p>
                                </div>

                                <h3 style="font-size: 1.5rem; color: var(--rose-gold); margin-bottom: 1.5rem;">Visit Our Store</h3>

                                <div style="display: flex; flex-direction: column; gap: 1.5rem;">
                                    <div class="dashboard-card">
                                        <div style="display: flex; gap: 1rem;">
                                            <div style="font-size: 1.5rem;">📍</div>
                                            <div>
                                                <h4 style="font-weight: 600; color: #1f2937; margin-bottom: 0.25rem;">Address</h4>
                                                <p style="color: #6b7280;">Shop No. 12, Fashion Street</p>
                                                <p style="color: #6b7280;">Near City Mall, Mumbai - 400001</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="dashboard-card">
                                        <div style="display: flex; gap: 1rem;">
                                            <div style="font-size: 1.5rem;">📞</div>
                                            <div>
                                                <h4 style="font-weight: 600; color: #1f2937; margin-bottom: 0.25rem;">Phone</h4>
                                                <p style="color: #6b7280;">+91 98765 43210</p>
                                                <p style="color: #6b7280;">+91 98765 43211</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="dashboard-card">
                                        <div style="display: flex; gap: 1rem;">
                                            <div style="font-size: 1.5rem;">✉️</div>
                                            <div>
                                                <h4 style="font-weight: 600; color: #1f2937; margin-bottom: 0.25rem;">Email</h4>
                                                <p style="color: #6b7280;">krishnatailor@gmail.com</p>
                                                <p style="color: #6b7280;">info@krishnatailor.com</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="dashboard-card">
                                        <div style="display: flex; gap: 1rem;">
                                            <div style="font-size: 1.5rem;">⏰</div>
                                            <div>
                                                <h4 style="font-weight: 600; color: #1f2937; margin-bottom: 0.25rem;">Business Hours</h4>
                                                <p style="color: #6b7280;">Monday - Saturday: 10:00 AM - 8:00 PM</p>
                                                <p style="color: #6b7280;">Sunday: Closed</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div style="background: linear-gradient(to bottom right, var(--pink-50), var(--lavender-50)); border-radius: 1.5rem; padding: 2rem; border: 1px solid var(--pink-200);">
                                    <h2 style="font-size: 1.5rem; color: var(--rose-gold); margin-bottom: 1.5rem;">Send Us a Message</h2>
                                    <form onsubmit="handleContactSubmit(event)">
                                        <div class="form-group">
                                            <label class="form-label">Your Name *</label>
                                            <input type="text" class="form-input" id="contactName" required>
                                        </div>

                                        <div class="form-group">
                                            <label class="form-label">Email Address *</label>
                                            <input type="email" class="form-input" id="contactEmail" required>
                                        </div>

                                        <div class="form-group">
                                            <label class="form-label">Your Message *</label>
                                            <textarea class="form-textarea" id="contactMessage" rows="6" required></textarea>
                                        </div>

                                        <button type="submit" class="btn-primary" style="width: 100%;">
                                            Send Message
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
}

// Handle Contact Submit
function handleContactSubmit(event) {
    event.preventDefault();
    alert('Thank you for your message! We will get back to you shortly.');
    event.target.reset();
}

// Dashboard Page
function getDashboardPage() {
    return `
                <div style="background: linear-gradient(to right, var(--pink-50), var(--lavender-50)); border-bottom: 1px solid var(--pink-200); padding: 3rem 1rem;">
                    <div class="container">
                        <h1 style="font-size: 3rem; color: var(--rose-gold); margin-bottom: 0.5rem;">Welcome, ${userName}!</h1>
                        <p style="color: #6b7280;">Manage your orders, watchlist, and more</p>
                    </div>
                </div>

                <div class="section">
                    <div class="container">
                        <div class="dashboard-tabs">
                            <button class="dashboard-tab active" onclick="switchTab('orders')">📦 My Orders</button>
                            <button class="dashboard-tab" onclick="switchTab('watchlist')">❤️ Watchlist</button>
                            <button class="dashboard-tab" onclick="switchTab('folders')">📁 My Folders</button>
                            <button class="dashboard-tab" onclick="switchTab('notifications')">🔔 Notifications</button>
                        </div>

                        <div id="dashboardContent">
                            <h2 style="font-size: 1.5rem; color: var(--rose-gold); margin-bottom: 1.5rem;">My Orders</h2>

                            <div class="dashboard-card">
                                <div style="display: flex; justify-content: space-between;">
                                    <div>
                                        <h3 style="font-size: 1.125rem; font-weight: 600; color: #1f2937; margin-bottom: 0.5rem;">Designer Blouse Stitching</h3>
                                        <p style="font-size: 0.875rem; color: #6b7280; margin-bottom: 0.5rem;">Booking Date: 2025-10-08</p>
                                        <p style="color: var(--rose-gold); font-weight: 600;">₹650</p>
                                    </div>
                                    <div style="text-align: right;">
                                        <div style="color: #eab308; font-size: 1.5rem;">⏱️</div>
                                        <span style="font-size: 0.875rem; font-weight: 500;">In Progress</span>
                                    </div>
                                </div>
                            </div>

                            <div class="dashboard-card">
                                <div style="display: flex; justify-content: space-between;">
                                    <div>
                                        <h3 style="font-size: 1.125rem; font-weight: 600; color: #1f2937; margin-bottom: 0.5rem;">Chaniya Choli Complete Set</h3>
                                        <p style="font-size: 0.875rem; color: #6b7280; margin-bottom: 0.5rem;">Booking Date: 2025-09-25</p>
                                        <p style="color: var(--rose-gold); font-weight: 600;">₹2500</p>
                                    </div>
                                    <div style="text-align: right;">
                                        <div style="color: #22c55e; font-size: 1.5rem;">✓</div>
                                        <span style="font-size: 0.875rem; font-weight: 500;">Completed</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
}

// Switch Dashboard Tab
function switchTab(tab) {
    // Update active tab
    document.querySelectorAll('.dashboard-tab').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    const content = document.getElementById('dashboardContent');

    switch (tab) {
        case 'orders':
            content.innerHTML = `
                        <h2 style="font-size: 1.5rem; color: var(--rose-gold); margin-bottom: 1.5rem;">My Orders</h2>
                        <div class="dashboard-card">
                            <div style="display: flex; justify-content: space-between;">
                                <div>
                                    <h3 style="font-size: 1.125rem; font-weight: 600; color: #1f2937; margin-bottom: 0.5rem;">Designer Blouse Stitching</h3>
                                    <p style="font-size: 0.875rem; color: #6b7280; margin-bottom: 0.5rem;">Booking Date: 2025-10-08</p>
                                    <p style="color: var(--rose-gold); font-weight: 600;">₹650</p>
                                </div>
                                <div style="text-align: right;">
                                    <div style="color: #eab308; font-size: 1.5rem;">⏱️</div>
                                    <span style="font-size: 0.875rem; font-weight: 500;">In Progress</span>
                                </div>
                            </div>
                        </div>
                    `;
            break;
        case 'watchlist':
            content.innerHTML = `
                        <h2 style="font-size: 1.5rem; color: var(--rose-gold); margin-bottom: 1.5rem;">Saved Styles</h2>
                        <div class="grid grid-3">
                            <div class="dashboard-card" style="position: relative;">
                                <div style="height: 12rem; overflow: hidden; border-radius: 0.75rem; margin-bottom: 1rem;">
                                    <img src="https://images.pexels.com/photos/6311599/pexels-photo-6311599.jpeg?auto=compress&cs=tinysrgb&w=400" style="width: 100%; height: 100%; object-fit: cover;">
                                </div>
                                <h3 style="font-weight: 600; color: #1f2937;">Floral Embroidered Blouse</h3>
                                <button style="position: absolute; top: 1rem; right: 1rem; background: white; border: none; border-radius: 50%; padding: 0.5rem; cursor: pointer;">❤️</button>
                            </div>
                        </div>
                    `;
            break;
        case 'folders':
            content.innerHTML = `
                        <h2 style="font-size: 1.5rem; color: var(--rose-gold); margin-bottom: 1.5rem;">My Lookbooks</h2>
                        <div class="grid grid-3">
                            <div class="dashboard-card" style="cursor: pointer;">
                                <div style="font-size: 3rem; margin-bottom: 1rem;">📁</div>
                                <h3 style="font-size: 1.125rem; font-weight: 600; color: #1f2937; margin-bottom: 0.5rem;">Navratri Collection</h3>
                                <p style="font-size: 0.875rem; color: #6b7280;">8 items</p>
                            </div>
                        </div>
                    `;
            break;
        case 'notifications':
            content.innerHTML = `
                        <h2 style="font-size: 1.5rem; color: var(--rose-gold); margin-bottom: 1.5rem;">Notifications</h2>
                        <div class="dashboard-card">
                            <div style="display: flex; gap: 1rem;">
                                <div style="font-size: 1.5rem;">🔔</div>
                                <div>
                                    <p style="color: #1f2937; margin-bottom: 0.25rem;">Your Designer Blouse order is ready for pickup!</p>
                                    <p style="font-size: 0.875rem; color: #9ca3af;">2025-10-04</p>
                                </div>
                            </div>
                        </div>
                    `;
            break;
    }
}

// Initialize Dashboard
function initDashboard() {
    // Dashboard already rendered
}

// Login Page
function getLoginPage() {
    return `
                <div class="section" style="min-height: 80vh; display: flex; align-items: center; justify-center; padding: 4rem 1rem;">
                    <div class="container">
                        <div style="max-width: 28rem; margin: 0 auto;">
                            <div style="text-align: center; margin-bottom: 2rem;">
                                <img src="/ICON.png" alt="Krishna Ladies Tailor" style="height: 80px; width: 80px; object-fit: contain; margin: 0 auto 1rem;">
                                <h1 style="font-size: 2.5rem; color: var(--rose-gold); margin-bottom: 0.5rem;">Welcome Back</h1>
                                <p style="color: #6b7280;">Sign in to your account to continue</p>
                            </div>

                            <div style="background: white; border-radius: 1.5rem; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1); border: 1px solid var(--pink-200); padding: 2rem;">
                                <form onsubmit="handleLogin(event)">
                                    <div class="form-group">
                                        <label class="form-label">✉️ Email Address *</label>
                                        <input type="email" class="form-input" id="loginEmail" required>
                                    </div>

                                    <div class="form-group">
                                        <label class="form-label">🔒 Password *</label>
                                        <input type="password" class="form-input" id="loginPassword" required minlength="6">
                                    </div>

                                    <button type="submit" class="btn-primary" style="width: 100%; padding: 1rem 2rem; font-size: 1.125rem;">
                                        Sign In
                                    </button>
                                </form>
                            </div>

                            <p style="text-align: center; font-size: 0.875rem; color: #9ca3af; margin-top: 1.5rem;">
                                By continuing, you agree to our Terms of Service and Privacy Policy
                            </p>
                        </div>
                    </div>
                </div>
            `;
}

// Handle Login
function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const name = email.split('@')[0];

    isAuthenticated = true;
    userName = name.charAt(0).toUpperCase() + name.slice(1);

    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('userName', userName);

    updateAuthUI();
    navigateTo('dashboard');
}

// Service Worker Registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').then(
            registration => {
                console.log('ServiceWorker registration successful');
            },
            err => {
                console.log('ServiceWorker registration failed: ', err);
            }
        );
    });
}

// Initialize App
window.addEventListener('DOMContentLoaded', init);
