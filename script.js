// Wait for the entire HTML document to be loaded and parsed
document.addEventListener('DOMContentLoaded', () => {

    // --- CONVERSION RATE ---
    const USD_TO_INR_RATE = 83; // Set our conversion rate: $1 = ₹83

    // --- SHARED FUNCTIONALITY: ACTIVE NAVIGATION LINK ---
    const setActiveNav = () => {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('nav ul li a');

        navLinks.forEach(link => {
            const linkPage = link.getAttribute('href');
            if (linkPage === currentPage) {
                link.classList.add('active-nav');
            }
        });
    };
    setActiveNav();

    // --- TASK 1: DYNAMIC PACKAGES PAGE ---
    const packages = [
        { id: 1, destination: 'Paris, France', durationDays: 5, basePrice: 1200, season: 'peak', imageName: 'paris.jpg' },
        { id: 2, destination: 'Kyoto, Japan', durationDays: 7, basePrice: 2500, season: 'off-season', imageName: 'kyoto.jpg' },
        { id: 3, destination: 'Bali, Indonesia', durationDays: 10, basePrice: 1800, season: 'peak', imageName: 'beach_bali.jpg' }
    ];

    const calculateFinalPrice = (package) => {
        let seasonalMultiplier = 1.0;
        switch (package.season) {
            case 'peak':
                seasonalMultiplier = 1.25;
                break;
            case 'off-season':
                seasonalMultiplier = 0.85;
                break;
            default:
                 seasonalMultiplier = 1.0;
        }
        return package.basePrice * seasonalMultiplier;
    };

    const renderPackages = () => {
        const packagesGrid = document.getElementById('packages-grid');
        if (!packagesGrid) return;

        let packagesHTML = '';
        packages.forEach(pkg => {
            const finalPriceInUSD = calculateFinalPrice(pkg);
            const finalPriceInINR = finalPriceInUSD * USD_TO_INR_RATE;
            packagesHTML += `
                <div class="package-card">
                    <img src="${pkg.imageName}" alt="Image of ${pkg.destination}">
                    <div class="package-info">
                        <h3>${pkg.destination}</h3>
                        <p>${pkg.durationDays - 1} Nights</p>
                        <p>Season: ${pkg.season}</p>
                        <div class="price">Final Price: ₹${finalPriceInINR.toFixed(0)}</div>
                        <a href="booking.html" class="btn">Book Now</a>
                    </div>
                </div>
            `;
        });
        packagesGrid.innerHTML = packagesHTML;
    };
    renderPackages();

    // --- TASK 2: BOOKING PRICE ESTIMATOR ---
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        const checkInEl = document.getElementById('check-in');
        const checkOutEl = document.getElementById('check-out');
        const guestsEl = document.getElementById('guests');
        const packageEl = document.getElementById('package');
        const promoCodeEl = document.getElementById('promo-code');
        const priceDisplayEl = document.getElementById('estimated-total');
        const submitBtn = document.getElementById('submit-booking');
        
        const calculateEstimate = () => {
            const checkInDate = new Date(checkInEl.value);
            const checkOutDate = new Date(checkOutEl.value);
            const guests = parseInt(guestsEl.value);
            const selectedPackageId = parseInt(packageEl.value);
            const promoCode = promoCodeEl.value.toUpperCase().trim();

            let isValid = true;
            if (isNaN(checkInDate.getTime()) || isNaN(checkOutDate.getTime()) || checkOutDate <= checkInDate || guests <= 0) {
                isValid = false;
            }

            if (!isValid) {
                priceDisplayEl.textContent = 'Please fill all fields correctly.';
                submitBtn.disabled = true;
                return;
            }

            // Corrected Pricing Logic
            const nights = (checkOutDate - checkInDate) / (1000 * 60 * 60 * 24);
            const selectedPackage = packages.find(p => p.id === selectedPackageId);
            let total = (selectedPackage.basePrice / selectedPackage.durationDays) * nights;

            // 1. Apply per-guest surcharge
            if (guests > 2) {
                const extraGuests = guests - 2;
                const surchargePerGuest = 0.10; // 10% for each extra guest
                total *= (1 + (extraGuests * surchargePerGuest));
            }

            // 2. Apply promo code discount
            let discount = 0;
            switch (promoCode) {
                case 'EARLYBIRD':
                    discount = 0.10; // 10% discount
                    break;
                case 'HOLIDAY20':
                    discount = 0.20; // 20% discount
                    break;
            }
            
            const finalTotalUSD = total * (1 - discount);
            const finalTotalINR = finalTotalUSD * USD_TO_INR_RATE; // Convert to INR

            // Update UI
            priceDisplayEl.textContent = `Estimated Total: ₹${finalTotalINR.toFixed(0)}`;
            submitBtn.disabled = false;
        };

        bookingForm.addEventListener('change', calculateEstimate);
        bookingForm.addEventListener('keyup', calculateEstimate);
    }

    // --- TASK 3: GALLERY WITH MODAL ---
    const galleryGrid = document.getElementById('gallery-grid');
    if (galleryGrid) {
        const galleryImages = [
            { thumb: 'eiffel_tower.jpg', large: 'eiffel_tower.jpg', alt: 'Eiffel Tower in Paris' },
            { thumb: 'download.jpg',     large: 'download.jpg',     alt: 'Temples in Kyoto' },
            { thumb: 'bali.jpg',         large: 'bali.jpg',         alt: 'Beaches of Bali' },
            { thumb: 'bali2.jpg',        large: 'bali2.jpg',        alt: 'Scenic view in Bali' },
            { thumb: 'pyramid_giza.jpg', large: 'pyramid_giza.jpg', alt: 'Pyramids of Giza in Cairo' }
        ];

        galleryGrid.innerHTML = galleryImages.map(img => `
            <div class="gallery-item">
                <img src="${img.thumb}" data-large="${img.large}" alt="${img.alt}" class="thumbnail">
            </div>
        `).join('');

        const modal = document.getElementById('imageModal');
        const modalImg = document.getElementById('modalImage');
        const modalCaption = document.getElementById('modalCaption');
        const closeModal = document.querySelector('.close-modal');

        galleryGrid.addEventListener('click', (e) => {
            if (e.target.classList.contains('thumbnail')) {
                modal.style.display = 'block';
                modalImg.src = e.target.dataset.large;
                modalCaption.textContent = e.target.alt;
            }
        });

        closeModal.addEventListener('click', () => modal.style.display = 'none');
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }
});