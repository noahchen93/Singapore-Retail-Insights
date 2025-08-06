document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    mobileMenuButton.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
        
        // Toggle icon between menu and x
        const icon = mobileMenuButton.querySelector('i');
        if (mobileMenu.classList.contains('active')) {
            icon.setAttribute('data-lucide', 'x');
        } else {
            icon.setAttribute('data-lucide', 'menu');
        }
        
        // Refresh icons
        lucide.createIcons();
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Close mobile menu if open
            if (mobileMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
                const icon = mobileMenuButton.querySelector('i');
                icon.setAttribute('data-lucide', 'menu');
                lucide.createIcons();
            }
            
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 70, // Account for header height
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Create Grab icon for payment methods section
    lucide.icons.grab = {
        name: 'grab',
        toSvg: function() {
            return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
                <path d="M12 16V8M8 12h8"/>
            </svg>`;
        }
    };
    
    // Create smartphone-nfc icon for payment methods section
    lucide.icons['smartphone-nfc'] = {
        name: 'smartphone-nfc',
        toSvg: function() {
            return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
                <path d="M12 18h.01"/>
                <path d="M8 5h8"/>
                <path d="M15 10c.5 0 1.5-.5 1.5-2s-1-2-1.5-2"/>
                <path d="M17 8h.01"/>
                <path d="M12 6c-.5 0-1.5.5-1.5 2s1 2 1.5 2"/>
                <path d="M10 8h-.01"/>
            </svg>`;
        }
    };
    
    // Initialize all Lucide icons
    lucide.createIcons();
});
