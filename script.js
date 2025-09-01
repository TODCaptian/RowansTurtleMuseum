// Rowan Brown's Turtle Emoji Museum - Interactive Features
document.addEventListener('DOMContentLoaded', function() {
    initializeImageModal();
    initializeSearch();
    initializeSmoothScrolling();
    initializeAnimations();
    initializeExhibitNavigation();
});

// Image Modal Functionality
function initializeImageModal() {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const closeBtn = document.querySelector('.close');
    
    if (!modal || !modalImg) return;
    
    // Add click handlers to all turtle images
    document.querySelectorAll('.turtle-image').forEach(img => {
        img.addEventListener('click', function() {
            modal.style.display = 'flex';
            modalImg.src = this.src;
            modalImg.alt = this.alt;
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });
    });
    
    // Close modal functionality
    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
    
    // Close on background click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            closeModal();
        }
    });
}

// Search Functionality
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const turtleCards = document.querySelectorAll('.turtle-card, .exhibit-card, .doc-entry');
        
        turtleCards.forEach(card => {
            const name = card.getAttribute('data-name') || '';
            const text = card.textContent.toLowerCase();
            
            if (name.toLowerCase().includes(searchTerm) || text.includes(searchTerm)) {
                card.style.display = '';
                card.classList.add('fade-in');
            } else {
                card.style.display = 'none';
                card.classList.remove('fade-in');
            }
        });
        
        // Show "no results" message if needed
        const visibleCards = Array.from(turtleCards).filter(card => 
            card.style.display !== 'none'
        );
        
        updateSearchResults(visibleCards.length, searchTerm);
    });
}

function updateSearchResults(count, searchTerm) {
    // Remove existing no-results message
    const existingMessage = document.querySelector('.no-results-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    if (count === 0 && searchTerm.trim() !== '') {
        const noResultsMessage = document.createElement('div');
        noResultsMessage.className = 'no-results-message';
        noResultsMessage.innerHTML = `
            <div style="text-align: center; padding: 2rem; color: #666;">
                <h3>No turtles found</h3>
                <p>Try searching for different terms like "happy", "cosmic", or "hybrid"</p>
            </div>
        `;
        
        const container = document.querySelector('.turtles-grid, .exhibits-grid, .doc-content .container');
        if (container) {
            container.appendChild(noResultsMessage);
        }
    }
}

// Smooth Scrolling
function initializeSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Animation on Scroll
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observe all cards and sections
    document.querySelectorAll('.turtle-card, .exhibit-card, .doc-section').forEach(el => {
        observer.observe(el);
    });
}

// Exhibit Navigation
function initializeExhibitNavigation() {
    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey || e.metaKey) return; // Don't interfere with browser shortcuts
        
        const currentUrl = window.location.pathname;
        const exhibitMatch = currentUrl.match(/exhibit(\d+)\.html/);
        
        if (exhibitMatch) {
            const currentExhibit = parseInt(exhibitMatch[1]);
            let nextExhibit = null;
            
            if (e.key === 'ArrowLeft' && currentExhibit > 1) {
                nextExhibit = currentExhibit - 1;
            } else if (e.key === 'ArrowRight' && currentExhibit < 11) {
                nextExhibit = currentExhibit + 1;
            }
            
            if (nextExhibit) {
                window.location.href = `exhibit${nextExhibit}.html`;
            }
        }
    });
    
    // Add exhibit counter and navigation hints
    addExhibitNavigation();
}

function addExhibitNavigation() {
    const currentUrl = window.location.pathname;
    const exhibitMatch = currentUrl.match(/exhibit(\d+)\.html/);
    
    if (exhibitMatch) {
        const currentExhibit = parseInt(exhibitMatch[1]);
        const container = document.querySelector('.exhibit-hero .container');
        
        if (container) {
            const navHint = document.createElement('div');
            navHint.className = 'exhibit-navigation';
            navHint.innerHTML = `
                <div style="margin-top: 1rem; font-size: 0.9rem; opacity: 0.8;">
                    <p>Use ← → arrow keys to navigate between exhibits</p>
                    <div style="margin-top: 0.5rem;">
                        ${currentExhibit > 1 ? `<a href="exhibit${currentExhibit - 1}.html" style="color: white; margin-right: 1rem;">← Exhibit ${currentExhibit - 1}</a>` : ''}
                        <span>Exhibit ${currentExhibit} of 11</span>
                        ${currentExhibit < 11 ? `<a href="exhibit${currentExhibit + 1}.html" style="color: white; margin-left: 1rem;">Exhibit ${currentExhibit + 1} →</a>` : ''}
                    </div>
                </div>
            `;
            container.appendChild(navHint);
        }
    }
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Loading Animation for Dynamic Content
function showLoading(container) {
    container.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <p>Loading turtle specimens...</p>
        </div>
    `;
}

// Random Turtle Feature
function getRandomTurtle() {
    const exhibits = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    const randomExhibit = exhibits[Math.floor(Math.random() * exhibits.length)];
    window.location.href = `exhibit${randomExhibit}.html`;
}

// Add random turtle button if on homepage
if (window.location.pathname.includes('index.html') || window.location.pathname.endsWith('/')) {
    document.addEventListener('DOMContentLoaded', function() {
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            const randomButton = document.createElement('a');
            randomButton.href = '#';
            randomButton.className = 'cta-button';
            randomButton.style.marginLeft = '1rem';
            randomButton.textContent = '🎲 Random Exhibit';
            randomButton.addEventListener('click', function(e) {
                e.preventDefault();
                getRandomTurtle();
            });
            
            const existingButton = heroContent.querySelector('.cta-button');
            if (existingButton) {
                existingButton.parentNode.insertBefore(randomButton, existingButton.nextSibling);
            }
        }
    });
}

// Enhanced Search with Filters
function initializeAdvancedSearch() {
    const searchContainer = document.querySelector('.search-container');
    if (!searchContainer || document.querySelector('.filter-controls')) return;
    
    const filterControls = document.createElement('div');
    filterControls.className = 'filter-controls';
    filterControls.innerHTML = `
        <div style="margin-top: 1rem; display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
            <button class="filter-btn active" data-filter="all">All Turtles</button>
            <button class="filter-btn" data-filter="emotional">Emotional</button>
            <button class="filter-btn" data-filter="hybrid">Hybrids</button>
            <button class="filter-btn" data-filter="cosmic">Cosmic</button>
            <button class="filter-btn" data-filter="action">Action</button>
        </div>
    `;
    
    searchContainer.appendChild(filterControls);
    
    // Add filter functionality
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            filterTurtles(filter);
        });
    });
}

function filterTurtles(filter) {
    const cards = document.querySelectorAll('.turtle-card, .exhibit-card');
    
    cards.forEach(card => {
        const shouldShow = filter === 'all' || cardMatchesFilter(card, filter);
        card.style.display = shouldShow ? '' : 'none';
        
        if (shouldShow) {
            card.classList.add('fade-in');
        }
    });
}

function cardMatchesFilter(card, filter) {
    const text = card.textContent.toLowerCase();
    
    switch(filter) {
        case 'emotional':
            return text.includes('emotion') || text.includes('happy') || text.includes('sad') || 
                   text.includes('angry') || text.includes('love') || text.includes('crying');
        case 'hybrid':
            return text.includes('hybrid') || text.includes('animal') || text.includes('cat') || 
                   text.includes('dog') || text.includes('bear') || text.includes('fox');
        case 'cosmic':
            return text.includes('cosmic') || text.includes('space') || text.includes('moon') || 
                   text.includes('star') || text.includes('earth') || text.includes('sun');
        case 'action':
            return text.includes('action') || text.includes('adventure') || text.includes('vibrating') || 
                   text.includes('moving') || text.includes('dynamic');
        default:
            return true;
    }
}

// Add CSS for filter buttons
const filterStyles = document.createElement('style');
filterStyles.textContent = `
    .filter-btn {
        background: #e8f5e8;
        color: #2c5530;
        border: 2px solid #4a7c59;
        padding: 0.5rem 1rem;
        border-radius: 20px;
        cursor: pointer;
        font-weight: 600;
        transition: all 0.3s ease;
    }
    
    .filter-btn:hover,
    .filter-btn.active {
        background: #4a7c59;
        color: white;
        transform: translateY(-2px);
    }
`;
document.head.appendChild(filterStyles);

// Initialize advanced search on exhibit pages
if (window.location.pathname.includes('exhibit')) {
    document.addEventListener('DOMContentLoaded', initializeAdvancedSearch);
}

// Turtle Counter
function updateTurtleCount() {
    const visibleTurtles = document.querySelectorAll('.turtle-card:not([style*="display: none"])');
    const countElement = document.querySelector('.turtle-count');
    
    if (countElement) {
        countElement.textContent = `Showing ${visibleTurtles.length} turtles`;
    }
}

// Performance optimization for large galleries
function lazyLoadImages() {
    const images = document.querySelectorAll('.turtle-image[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Easter Egg: Konami Code for Special Turtle
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.code);
    
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (JSON.stringify(konamiCode) === JSON.stringify(konamiSequence)) {
        showSecretTurtle();
        konamiCode = [];
    }
});

function showSecretTurtle() {
    const secretTurtle = document.createElement('div');
    secretTurtle.innerHTML = `
        <div style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); 
                    background: white; padding: 2rem; border-radius: 15px; box-shadow: 0 10px 30px rgba(0,0,0,0.3);
                    text-align: center; z-index: 9999; border: 3px solid gold;">
            <h3 style="color: #2c5530; margin-bottom: 1rem;">🐢✨ Secret Turtle Discovered! ✨🐢</h3>
            <p style="font-size: 4rem; margin: 1rem 0;">🐢🎮</p>
            <p style="color: #666;">The legendary Gaming Turtle - Master of Codes!</p>
            <button onclick="this.parentElement.parentElement.remove()" 
                    style="background: #4a7c59; color: white; border: none; padding: 0.5rem 1rem; 
                           border-radius: 20px; cursor: pointer; margin-top: 1rem;">
                Amazing!
            </button>
        </div>
    `;
    document.body.appendChild(secretTurtle);
    
    setTimeout(() => {
        if (secretTurtle.parentNode) {
            secretTurtle.remove();
        }
    }, 5000);
}

// Turtle Sound Effects (optional fun feature)
function addSoundEffects() {
    // Create a simple sound effect for turtle clicks
    document.querySelectorAll('.turtle-image').forEach(img => {
        img.addEventListener('click', function() {
            // Create a subtle click sound using Web Audio API
            try {
                const audioContext = new (window.AudioContext || window.webkitAudioContext)();
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                
                oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.1);
                
                gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
                
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.1);
            } catch (e) {
                // Silently fail if Web Audio API is not supported
            }
        });
    });
}

// Stats Animation
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalNumber = parseInt(target.textContent);
                let currentNumber = 0;
                const increment = finalNumber / 50;
                
                const timer = setInterval(() => {
                    currentNumber += increment;
                    target.textContent = Math.round(currentNumber) + (finalNumber > 50 ? '+' : '');
                    
                    if (currentNumber >= finalNumber) {
                        target.textContent = finalNumber + (finalNumber > 50 ? '+' : '');
                        clearInterval(timer);
                    }
                }, 30);
                
                observer.unobserve(target);
            }
        });
    });
    
    statNumbers.forEach(stat => observer.observe(stat));
}

// Initialize additional features based on page
document.addEventListener('DOMContentLoaded', function() {
    // Add sound effects on exhibit pages
    if (window.location.pathname.includes('exhibit')) {
        addSoundEffects();
    }
    
    // Animate stats on homepage
    if (window.location.pathname.includes('index.html') || window.location.pathname.endsWith('/')) {
        animateStats();
    }
});

// Accessibility improvements
function improveAccessibility() {
    // Add skip link
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: #4a7c59;
        color: white;
        padding: 8px;
        text-decoration: none;
        border-radius: 0 0 4px 0;
        transition: top 0.3s;
    `;
    
    skipLink.addEventListener('focus', function() {
        this.style.top = '0';
    });
    
    skipLink.addEventListener('blur', function() {
        this.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Add main content id
    const main = document.querySelector('main, .turtle-gallery');
    if (main) {
        main.id = 'main-content';
    }
}

// Initialize accessibility features
document.addEventListener('DOMContentLoaded', improveAccessibility);
