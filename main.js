// Mock data for artworks
const artworks = [
    {
        id: 1,
        title: "Silent Thought",
        price: "$120",
        imageUrl: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        height: "400px" // Dynamic masonry height simulation
    },
    {
        id: 2,
        title: "Pensive",
        price: "$150",
        imageUrl: "https://images.unsplash.com/photo-1544868202-bde6f0deedcd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        height: "300px"
    },
    {
        id: 3,
        title: "Charcoal Gaze",
        price: "$200",
        imageUrl: "https://images.unsplash.com/photo-1580136579312-94651dfd596d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        height: "450px"
    },
    {
        id: 4,
        title: "Ethereal Form",
        price: "$180",
        imageUrl: "https://images.unsplash.com/photo-1561214115-f2f114ce1437?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        height: "350px"
    },
    {
        id: 5,
        title: "Study details #04",
        price: "$90",
        imageUrl: "https://images.unsplash.com/photo-1533158307587-828f0a76ef46?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        height: "400px"
    },
    {
        id: 6,
        title: "Abstracted Muse",
        price: "$250",
        imageUrl: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        height: "320px"
    }
];

// Initialize Gallery
function initGallery() {
    const galleryGrid = document.getElementById('gallery-grid');
    if (!galleryGrid) return;

    galleryGrid.innerHTML = '';

    artworks.forEach(art => {
        const item = document.createElement('div');
        item.className = 'gallery-item';

        // Sepia/Greyscale filter applied visually simulating raw sketch aesthetic
        const filterStyle = 'filter: grayscale(80%) sepia(30%) hue-rotate(5deg);';

        item.innerHTML = `
            <img src="${art.imageUrl}" alt="${art.title}" class="gallery-img" style="height: ${art.height}; ${filterStyle}">
            <div class="gallery-info">
                <h3 class="gallery-title">${art.title}</h3>
                <p class="gallery-price">${art.price}</p>
                <button class="btn btn-primary" style="margin-top: 10px; padding: 0.5rem 1rem; font-size: 0.8rem;">Add to Cart</button>
            </div>
        `;

        galleryGrid.appendChild(item);
    });
}

// Order Form Submission Mock
function handleFormSubmit() {
    const form = document.getElementById('order-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerText;

        // Mock loading state
        btn.innerText = 'Submitting Request...';
        btn.disabled = true;
        btn.style.opacity = '0.7';

        // Mock network delay
        setTimeout(() => {
            btn.innerText = 'Request Sent Successfully!';
            btn.style.backgroundColor = 'var(--clr-text-muted)';

            form.reset();

            // Reset button after 3 seconds
            setTimeout(() => {
                btn.innerText = originalText;
                btn.disabled = false;
                btn.style.opacity = '1';
                btn.style.backgroundColor = '';
            }, 3000);
        }, 1500);
    });
}

// Navbar scroll logic
function handleNavbar() {
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.05)';
            navbar.style.padding = 'var(--spacing-sm) var(--spacing-xl)';
            navbar.style.background = 'rgba(247, 243, 238, 0.95)';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.padding = 'var(--spacing-md) var(--spacing-xl)';
            navbar.style.background = 'rgba(247, 243, 238, 0.85)';
        }
    });
}

// Initialize all features when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initGallery();
    handleFormSubmit();
    handleNavbar();
});
