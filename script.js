// Car Inventory Data
const carsData = [
    {
        id: 1,
        make: "Toyota",
        model: "Camry",
        year: 2024,
        price: 28500,
        mileage: 0,
        bodyType: "Sedan",
        transmission: "Automatic",
        fuelType: "Gasoline",
        image: "https://images.unsplash.com/photo-1629897048514-3dd741519a9a?w=600&h=400&fit=crop",
        badge: "New",
        features: ["Bluetooth", "Backup Camera", "Lane Assist"]
    },
    {
        id: 2,
        make: "Honda",
        model: "CR-V",
        year: 2023,
        price: 32000,
        mileage: 15000,
        bodyType: "SUV",
        transmission: "Automatic",
        fuelType: "Gasoline",
        image: "https://images.unsplash.com/photo-1568844293986-8d0400bd4745?w=600&h=400&fit=crop",
        badge: "Certified",
        features: ["AWD", "Sunroof", "Leather Seats"]
    },
    {
        id: 3,
        make: "BMW",
        model: "X5",
        year: 2023,
        price: 62000,
        mileage: 12000,
        bodyType: "SUV",
        transmission: "Automatic",
        fuelType: "Gasoline",
        image: "https://images.unsplash.com/photo-1556189250-72ba954e96ad?w=600&h=400&fit=crop",
        badge: "Luxury",
        features: ["Navigation", "Premium Sound", "Panoramic Roof"]
    },
    {
        id: 4,
        make: "Mercedes",
        model: "C-Class",
        year: 2024,
        price: 48000,
        mileage: 0,
        bodyType: "Sedan",
        transmission: "Automatic",
        fuelType: "Gasoline",
        image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&h=400&fit=crop",
        badge: "New",
        features: ["AMG Package", "LED Lights", "Sport Seats"]
    },
    {
        id: 5,
        make: "Audi",
        model: "Q7",
        year: 2022,
        price: 55000,
        mileage: 25000,
        bodyType: "SUV",
        transmission: "Automatic",
        fuelType: "Gasoline",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd5?w=600&h=400&fit=crop",
        badge: "Featured",
        features: ["Quattro AWD", "Virtual Cockpit", "Massage Seats"]
    },
    {
        id: 6,
        make: "Ford",
        model: "F-150",
        year: 2023,
        price: 45000,
        mileage: 18000,
        bodyType: "Truck",
        transmission: "Automatic",
        fuelType: "Gasoline",
        image: "https://images.unsplash.com/photo-1550564504-7b0c755d6f1a?w=600&h=400&fit=crop",
        badge: "Popular",
        features: ["4WD", "Towing Package", "Bed Liner"]
    },
    {
        id: 7,
        make: "Toyota",
        model: "RAV4",
        year: 2023,
        price: 30000,
        mileage: 20000,
        bodyType: "SUV",
        transmission: "Automatic",
        fuelType: "Hybrid",
        image: "https://images.unsplash.com/photo-1609521263047-f8f1aca26395?w=600&h=400&fit=crop",
        badge: "Hybrid",
        features: ["AWD", "Safety Sense", "Apple CarPlay"]
    },
    {
        id: 8,
        make: "Honda",
        model: "Accord",
        year: 2024,
        price: 29500,
        mileage: 0,
        bodyType: "Sedan",
        transmission: "Automatic",
        fuelType: "Gasoline",
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&h=400&fit=crop",
        badge: "New",
        features: ["Honda Sensing", "Wireless Charging", "Remote Start"]
    },
    {
        id: 9,
        make: "Chevrolet",
        model: "Tahoe",
        year: 2022,
        price: 58000,
        mileage: 28000,
        bodyType: "SUV",
        transmission: "Automatic",
        fuelType: "Gasoline",
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&h=400&fit=crop",
        badge: "Family",
        features: ["3rd Row", "4WD", "Premium Audio"]
    },
    {
        id: 10,
        make: "Nissan",
        model: "Altima",
        year: 2023,
        price: 26000,
        mileage: 15000,
        bodyType: "Sedan",
        transmission: "Automatic",
        fuelType: "Gasoline",
        image: "https://images.unsplash.com/photo-1580273916550-e323be2ebdd9?w=600&h=400&fit=crop",
        badge: "Value",
        features: ["ProPILOT", "Bose Audio", "Heated Seats"]
    },
    {
        id: 11,
        make: "Hyundai",
        model: "Tucson",
        year: 2024,
        price: 31000,
        mileage: 0,
        bodyType: "SUV",
        transmission: "Automatic",
        fuelType: "Gasoline",
        image: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=600&h=400&fit=crop",
        badge: "New",
        features: ["Smart Cruise", "Blind Spot", "Digital Key"]
    },
    {
        id: 12,
        make: "Kia",
        model: "Telluride",
        year: 2023,
        price: 47000,
        mileage: 10000,
        bodyType: "SUV",
        transmission: "Automatic",
        fuelType: "Gasoline",
        image: "https://images.unsplash.com/photo-1596707323564-3d8835c2d0b9?w=600&h=400&fit=crop",
        badge: "Award Winner",
        features: ["AWD", "Captain Chairs", "Harman Kardon"]
    }
];

// DOM Elements
let featuredCarsContainer, inventoryCarsContainer, paginationContainer;
let currentPage = 1;
const itemsPerPage = 6;
let filteredCars = [...carsData];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    featuredCarsContainer = document.getElementById('featuredCars');
    inventoryCarsContainer = document.getElementById('inventoryCars');
    paginationContainer = document.getElementById('pagination');

    // Load featured cars on homepage
    if (featuredCarsContainer) {
        loadFeaturedCars();
    }

    // Setup mobile navigation
    setupMobileNav();

    // Setup search form on homepage
    setupSearchForm();

    // Setup contact form
    setupContactForm();
});

// Load Featured Cars (first 6)
function loadFeaturedCars() {
    if (!featuredCarsContainer) return;

    const featured = carsData.slice(0, 6);
    featuredCarsContainer.innerHTML = featured.map(car => createCarCard(car)).join('');
}

// Create Car Card HTML
function createCarCard(car) {
    return `
        <div class="car-card" onclick="viewCarDetails(${car.id})">
            <div class="car-image">
                <img src="${car.image}" alt="${car.year} ${car.make} ${car.model}">
                ${car.badge ? `<span class="car-badge">${car.badge}</span>` : ''}
                <span class="car-price">$${car.price.toLocaleString()}</span>
            </div>
            <div class="car-details">
                <h3 class="car-title">${car.year} ${car.make} ${car.model}</h3>
                <div class="car-meta">
                    <span class="car-meta-item">
                        <i class="fas fa-tachometer-alt"></i>
                        ${car.mileage.toLocaleString()} mi
                    </span>
                    <span class="car-meta-item">
                        <i class="fas fa-gas-pump"></i>
                        ${car.fuelType}
                    </span>
                    <span class="car-meta-item">
                        <i class="fas fa-cog"></i>
                        ${car.transmission}
                    </span>
                </div>
                <div class="car-features">
                    ${car.features.slice(0, 3).map(f => `<span class="feature-tag">${f}</span>`).join('')}
                </div>
                <div class="car-actions">
                    <button class="btn btn-primary" onclick="event.stopPropagation(); scheduleTestDrive(${car.id})">
                        <i class="fas fa-calendar-check"></i> Test Drive
                    </button>
                    <button class="btn btn-outline" onclick="event.stopPropagation(); contactAboutCar(${car.id})">
                        <i class="fas fa-envelope"></i> Contact
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Load Inventory Page
function loadInventory() {
    if (!inventoryCarsContainer) return;

    setupFilters();
    applyFilters();
}

// Setup Filters
function setupFilters() {
    const applyBtn = document.getElementById('applyFilters');
    const clearBtn = document.getElementById('clearFilters');
    const sortSelect = document.getElementById('sortBy');

    if (applyBtn) {
        applyBtn.addEventListener('click', applyFilters);
    }

    if (clearBtn) {
        clearBtn.addEventListener('click', clearFilters);
    }

    if (sortSelect) {
        sortSelect.addEventListener('change', applyFilters);
    }

    // Update model dropdown based on make selection
    const makeSelect = document.getElementById('filterMake');
    const modelSelect = document.getElementById('filterModel');
    
    if (makeSelect && modelSelect) {
        makeSelect.addEventListener('change', function() {
            updateModels(this.value, modelSelect);
        });
    }
}

// Update Models based on Make
function updateModels(make, modelSelect) {
    const models = {
        'Toyota': ['Camry', 'Corolla', 'RAV4', 'Highlander', 'Tacoma'],
        'Honda': ['Accord', 'Civic', 'CR-V', 'Pilot', 'Odyssey'],
        'BMW': ['3 Series', '5 Series', 'X3', 'X5', 'X7'],
        'Mercedes': ['C-Class', 'E-Class', 'GLC', 'GLE', 'S-Class'],
        'Audi': ['A4', 'A6', 'Q5', 'Q7', 'Q8'],
        'Ford': ['F-150', 'Mustang', 'Explorer', 'Escape', 'Bronco'],
        'Chevrolet': ['Silverado', 'Tahoe', 'Suburban', 'Equinox', 'Malibu'],
        'Nissan': ['Altima', 'Maxima', 'Rogue', 'Pathfinder', 'Titan'],
        'Hyundai': ['Elantra', 'Sonata', 'Tucson', 'Santa Fe', 'Palisade'],
        'Kia': ['Optima', 'Forte', 'Sorento', 'Telluride', 'Sportage']
    };

    if (make && models[make]) {
        modelSelect.innerHTML = '<option value="">All Models</option>' + 
            models[make].map(m => `<option value="${m}">${m}</option>`).join('');
        modelSelect.disabled = false;
    } else {
        modelSelect.innerHTML = '<option value="">All Models</option>';
        modelSelect.disabled = true;
    }
}

// Apply Filters
function applyFilters() {
    const searchInput = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const make = document.getElementById('filterMake')?.value || '';
    const model = document.getElementById('filterModel')?.value || '';
    const minPrice = document.getElementById('minPrice')?.value || '';
    const maxPrice = document.getElementById('maxPrice')?.value || '';
    const year = document.getElementById('filterYear')?.value || '';
    const bodyType = document.getElementById('filterBody')?.value || '';
    const autoTrans = document.getElementById('autoTrans')?.checked || false;
    const manualTrans = document.getElementById('manualTrans')?.checked || false;
    const fuelType = document.getElementById('filterFuel')?.value || '';
    const sortBy = document.getElementById('sortBy')?.value || 'newest';

    filteredCars = carsData.filter(car => {
        // Search filter
        if (searchInput) {
            const searchString = `${car.make} ${car.model} ${car.year}`.toLowerCase();
            if (!searchString.includes(searchInput)) return false;
        }

        // Make filter
        if (make && car.make !== make) return false;

        // Model filter
        if (model && car.model !== model) return false;

        // Price filter
        if (minPrice && car.price < parseInt(minPrice)) return false;
        if (maxPrice && car.price > parseInt(maxPrice)) return false;

        // Year filter
        if (year && car.year.toString() !== year) return false;

        // Body type filter
        if (bodyType && car.bodyType !== bodyType) return false;

        // Transmission filter
        if (autoTrans || manualTrans) {
            if (autoTrans && !manualTrans && car.transmission !== 'Automatic') return false;
            if (!autoTrans && manualTrans && car.transmission !== 'Manual') return false;
            if (autoTrans && manualTrans) return true;
        }

        // Fuel type filter
        if (fuelType && car.fuelType !== fuelType) return false;

        return true;
    });

    // Sort results
    sortCars(sortBy);

    // Display results
    displayInventory();
}

// Sort Cars
function sortCars(sortBy) {
    switch(sortBy) {
        case 'newest':
            filteredCars.sort((a, b) => b.year - a.year);
            break;
        case 'oldest':
            filteredCars.sort((a, b) => a.year - b.year);
            break;
        case 'price-low':
            filteredCars.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredCars.sort((a, b) => b.price - a.price);
            break;
        case 'mileage-low':
            filteredCars.sort((a, b) => a.mileage - b.mileage);
            break;
        case 'mileage-high':
            filteredCars.sort((a, b) => b.mileage - a.mileage);
            break;
    }
}

// Display Inventory
function displayInventory() {
    if (!inventoryCarsContainer) return;

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedCars = filteredCars.slice(startIndex, endIndex);

    // Update results count
    const resultsCount = document.getElementById('resultsCount');
    if (resultsCount) {
        resultsCount.textContent = `Showing ${startIndex + 1}-${Math.min(endIndex, filteredCars.length)} of ${filteredCars.length} vehicles`;
    }

    // Display cars or no results message
    if (filteredCars.length === 0) {
        inventoryCarsContainer.innerHTML = `
            <div class="no-results">
                <i class="fas fa-car-crash"></i>
                <h3>No Vehicles Found</h3>
                <p>Try adjusting your filters to see more results.</p>
            </div>
        `;
    } else {
        inventoryCarsContainer.innerHTML = paginatedCars.map(car => createCarCard(car)).join('');
    }

    // Update pagination
    updatePagination();
}

// Update Pagination
function updatePagination() {
    if (!paginationContainer) return;

    const totalPages = Math.ceil(filteredCars.length / itemsPerPage);
    
    if (totalPages <= 1) {
        paginationContainer.innerHTML = '';
        return;
    }

    let paginationHTML = '';
    
    // Previous button
    paginationHTML += `<button ${currentPage === 1 ? 'disabled' : ''} onclick="changePage(${currentPage - 1})">
        <i class="fas fa-chevron-left"></i>
    </button>`;

    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
            paginationHTML += `<button class="${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
        } else if (i === currentPage - 2 || i === currentPage + 2) {
            paginationHTML += `<span style="padding: 10px;">...</span>`;
        }
    }

    // Next button
    paginationHTML += `<button ${currentPage === totalPages ? 'disabled' : ''} onclick="changePage(${currentPage + 1})">
        <i class="fas fa-chevron-right"></i>
    </button>`;

    paginationContainer.innerHTML = paginationHTML;
}

// Change Page
function changePage(page) {
    currentPage = page;
    displayInventory();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Clear Filters
function clearFilters() {
    const inputs = document.querySelectorAll('.filters-sidebar input, .filters-sidebar select');
    inputs.forEach(input => {
        if (input.type === 'checkbox') {
            input.checked = false;
        } else {
            input.value = '';
        }
    });

    currentPage = 1;
    filteredCars = [...carsData];
    applyFilters();
}

// Setup Mobile Navigation
function setupMobileNav() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
            }
        });
    }
}

// Setup Search Form (Homepage)
function setupSearchForm() {
    const searchForm = document.getElementById('searchForm');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const make = document.getElementById('make').value;
            const price = document.getElementById('price').value;
            const year = document.getElementById('year').value;

            // Redirect to inventory with filters
            let url = 'inventory.html';
            const params = [];

            if (make) params.push(`make=${make}`);
            if (price) params.push(`maxPrice=${price}`);
            if (year) params.push(`year=${year}`);

            if (params.length > 0) {
                url += '?' + params.join('&');
            }

            window.location.href = url;
        });
    }
}

// Setup Contact Form
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Show success message
            alert('Thank you for your message! Our team will contact you shortly.');
            contactForm.reset();
        });
    }
}

// View Car Details
function viewCarDetails(carId) {
    const car = carsData.find(c => c.id === carId);
    if (car) {
        alert(`Viewing details for ${car.year} ${car.make} ${car.model}\n\nPrice: $${car.price.toLocaleString()}\nMileage: ${car.mileage.toLocaleString()} miles\n\nIn a real application, this would open a detailed car page.`);
    }
}

// Schedule Test Drive
function scheduleTestDrive(carId) {
    const car = carsData.find(c => c.id === carId);
    if (car) {
        alert(`Test Drive Request for ${car.year} ${car.make} ${car.model}\n\nOur team will contact you to schedule your test drive!\n\nPhone: (123) 456-7890`);
    }
}

// Contact About Car
function contactAboutCar(carId) {
    const car = carsData.find(c => c.id === carId);
    if (car) {
        alert(`Inquiry about ${car.year} ${car.make} ${car.model}\n\nEmail us at: info@premiumauto.com\nOr call: (123) 456-7890`);
    }
}

// Export for use in other pages
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { carsData, loadInventory };
}
