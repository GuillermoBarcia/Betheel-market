// ==========================================
// BETHEEL MARKET - Professional JavaScript
// ==========================================

document.addEventListener('DOMContentLoaded', function () {
    // Initialize core features
    initNavigation();
    initSmoothScroll();
    initGalleryLightbox();
    initMascotInteraction();
});

// ==========================================
// MASCOT INTERACTION
// ==========================================
function initMascotInteraction() {
    const mascot = document.getElementById('mascotCharacter');
    const surprise = document.getElementById('mascotSurprise');
    let isOpening = false;

    if (!mascot || !surprise) return;

    mascot.addEventListener('click', function(e) {
        e.stopPropagation();
        
        // Prevent multiple simultaneous triggers
        if (isOpening) return;
        isOpening = true;

        const isActive = surprise.classList.contains('active');
        
        if (!isActive) {
            surprise.style.display = 'block';
            // Small timeout to allow display:block to take effect for transition
            setTimeout(() => {
                surprise.classList.add('active');
                isOpening = false;
            }, 10);
            
            // Auto-close after 5 seconds
            setTimeout(() => {
                if (surprise.classList.contains('active')) {
                    surprise.classList.remove('active');
                    setTimeout(() => { surprise.style.display = 'none'; }, 500);
                }
            }, 5000);
        } else {
            surprise.classList.remove('active');
            setTimeout(() => { 
                surprise.style.display = 'none'; 
                isOpening = false;
            }, 500);
        }
    });

    // Close when clicking anywhere else
    document.addEventListener('click', function() {
        if (surprise.classList.contains('active')) {
            surprise.classList.remove('active');
            setTimeout(() => { surprise.style.display = 'none'; }, 500);
        }
    });
}

// ==========================================
// NAVIGATION
// ==========================================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Navbar scroll effect for shadow and elegance
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });

    // Close menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.classList.remove('active');
        });
    });

    // Active link highlighting
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ==========================================
// SMOOTH SCROLL
// ==========================================
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);

            if (target) {
                const offsetTop = target.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ==========================================
// GALLERY LIGHTBOX
// ==========================================
function initGalleryLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('click', function () {
            const img = this.querySelector('img');
            const imgSrc = img.getAttribute('src');

            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.innerHTML = `
                <div class="lightbox-content" style="max-width: 90%; max-height: 90%; position: relative;">
                    <span class="lightbox-close" style="position: absolute; top: -40px; right: 0; font-size: 40px; color: white; cursor: pointer;">&times;</span>
                    <img src="${imgSrc}" alt="Imagen ampliada" style="max-width: 100%; max-height: 85vh; border-radius: 8px; border: 4px solid white;">
                </div>
            `;

            lightbox.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                z-index: 9999;
                display: flex;
                align-items: center;
                justify-content: center;
            `;

            document.body.appendChild(lightbox);

            const closeBtn = lightbox.querySelector('.lightbox-close');
            const closeHandler = () => document.body.removeChild(lightbox);
            
            closeBtn.addEventListener('click', closeHandler);
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) closeHandler();
            });
        });
    });
}
