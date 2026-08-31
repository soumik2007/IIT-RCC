// script.js

// ── Preloader Logic ──────────────────────────────────────────────────────────
// Kept OUTSIDE DOMContentLoaded so window.onload timing is never skewed.
const loader = document.getElementById('loader');

const hideLoader = (() => {
    let called = false; // guard: only ever hide once
    return () => {
        if (called) return;
        called = true;
        if (loader) loader.classList.add('fade-out');
    };
})();

// Primary: Wait exactly for the browser's native load event to finish.
// Then, explicitly guarantee the heavy hero WebP is fully decoded into memory.
// Primary: Fetch API with ReadableStream for Real-Time Progress Tracking.
function loadHeroImage() {
    const progressBar = document.getElementById('progressBar');
    const progressText = document.getElementById('progressText');
    const heroImage = document.getElementById('heroImage');
    
    // Fallback total bytes just in case Content-Length header is missing (~4.9MB)
    const fallbackTotal = 5133336; 

    fetch('hero.webp')
        .then(async response => {
            if (!response.ok) throw new Error('Network response failed');
            
            const contentLength = response.headers.get('content-length');
            const total = contentLength ? parseInt(contentLength, 10) : fallbackTotal;
            let loaded = 0;

            const reader = response.body.getReader();
            const chunks = [];

            // Read the stream chunk by chunk
            while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                
                chunks.push(value);
                loaded += value.length;
                
                // Calculate percentage (cap at 100)
                const percent = Math.min(100, Math.round((loaded / total) * 100));
                
                // Update the Progress UI
                if (progressBar) progressBar.style.width = percent + '%';
                if (progressText) progressText.innerText = percent + '%';
            }

            // Combine downloaded chunks into a complete Blob
            const blob = new Blob(chunks, { type: 'image/webp' });
            heroImage.src = URL.createObjectURL(blob);
            
            // Wait for the browser to physically unpack the image to memory
            if (typeof heroImage.decode === 'function') {
                heroImage.decode().then(hideLoader).catch(hideLoader);
            } else {
                hideLoader();
            }
        })
        .catch(error => {
            console.error('Error downloading hero image:', error);
            hideLoader(); // Drop loader if download completely fails
        });
}

// Kick off the download immediately
loadHeroImage();

// ── Everything else runs after DOM is ready ───────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.navbar');

    // Scroll effect on navbar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const body = document.querySelector('body');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            body.classList.toggle('no-scroll');
        });
    }

    // Close menu when a nav link is clicked
    document.querySelectorAll('.nav-links li a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            body.classList.remove('no-scroll');
        });
    });
});
