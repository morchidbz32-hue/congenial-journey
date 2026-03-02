/**
 * Maris Photographe - Complete JavaScript
 * All functionality in one optimized file
 */

// ============================================
// CONSTANTS
// ============================================

const LOGO_URL = "https://image2url.com/r2/default/images/1772388006009-fc3da095-482c-4e68-ad3b-69033fa67568.png";

const BACKGROUND_IMAGES = [
    "https://image2url.com/r2/default/images/1772294637088-f753fcc3-048a-40c9-ba46-112cc9efbdbc.jpg",
    "https://image2url.com/r2/default/images/1772294682819-007abfb8-a253-40b6-a435-2c0e553974b6.jpg",
    "https://image2url.com/r2/default/images/1772294715071-337ec8c8-dedb-493a-beea-7de9b431766e.jpg",
    "https://image2url.com/r2/default/images/1772294772563-85958772-8726-49ed-a49c-ca2394188767.jpg",
    "https://image2url.com/r2/default/images/1772294853322-96678446-9a41-4c24-8e0c-0c9eee558f5b.jpg"
];

const GALLERY_IMAGES = [
    "https://image2url.com/r2/default/images/1772384883993-7a9ac9af-35b9-4ae8-8810-ba63a3803d37.jpg",
    "https://image2url.com/r2/default/images/1772384921885-2618ac30-e708-4ea3-bde2-314eb53a26c2.jpg",
    "https://image2url.com/r2/default/images/1772384946923-9be0bd78-536b-41fb-8d7d-f10c371ebba8.jpg",
    "https://image2url.com/r2/default/images/1772384968930-7c805cb9-a732-4d7d-9ac3-263a4e563b06.jpg",
    "https://image2url.com/r2/default/images/1772385130319-e0066ea5-f748-47d1-af32-b61ea61e6ea4.jpg",
    "https://image2url.com/r2/default/images/1772385170038-a5d1beeb-591d-4099-8631-2754a736ba41.jpg",
    "https://image2url.com/r2/default/images/1772385194009-0e280410-64df-45cc-b43b-64369b99ebd6.jpg",
    "https://image2url.com/r2/default/images/1772385225239-1d0c8c65-6d43-459f-bfe5-01fd18bbf29e.jpg",
    "https://image2url.com/r2/default/images/1772386328039-07aedbb6-a47c-461f-9f90-ee74e6ef8904.jpg",
    "https://image2url.com/r2/default/images/1772386374234-7402d291-8f1d-4f7c-b987-e87e64b7fd69.jpg",
    "https://image2url.com/r2/default/images/1772386400358-0558fae7-4e2d-4904-b123-d2aae62e5122.jpg",
    "https://image2url.com/r2/default/images/1772386421053-de5d0d4d-dbfe-422a-bdda-8625c9601a55.jpg",
    "https://image2url.com/r2/default/images/1772386442462-185c546a-32de-44f3-9741-953893165da9.jpg",
    "https://image2url.com/r2/default/images/1772386475788-14e131f0-bfdf-4924-9e15-e6ee79d05e81.jpg",
    "https://image2url.com/r2/default/images/1772386674409-c22bb526-7b37-4d1e-9756-6881deede2fd.jpg"
];

const VIDEO_URL = "https://streamable.com/e/1hzxof?quality=highest";
const VIDEO_THUMBNAIL = "https://image2url.com/r2/default/images/1772385225239-1d0c8c65-6d43-459f-bfe5-01fd18bbf29e.jpg";
const FACEBOOK_URL = "https://www.facebook.com/maris.photographe";

const MARKETING_PHRASES = [
    "نخلد لحظاتكم الأجمل للأبد",
    "فن التصوير برؤية مستقبلية",
    "كل صورة تحكي قصة حب",
    "نحن لا نلتقط الصور، بل نلتقط المشاعر",
    "تميز في كل تفصيل صغير",
    "ذكرياتكم تستحق الأفضل دائماً",
    "إبداع يتجاوز حدود الخيال",
    "لمسة سحرية لكل لقطة",
    "توثيق احترافي لأجمل ليالي العمر",
    "عالم من الجمال في كادر واحد",
    "دقة، احترافية، وإبداع بلا حدود",
    "نجعل من لحظاتكم لوحات فنية",
    "شغفنا هو تخليد سعادتكم",
    "رؤية فنية فريدة لكل عروسين",
    "أناقة التصوير في أبهى صورها",
    "نصنع من الواقع خيالاً مبهراً",
    "احترافية تليق بمناسباتكم الخاصة",
    "كل زاوية تعكس جمالكم",
    "قصص حب موثقة بعدسة Maris",
    "ابتكار دائم في عالم الفوتوغرافيا",
    "جودة استثنائية لكل ذكرى",
    "نحن شركاؤكم في صناعة الذكريات",
    "تفاصيلكم الصغيرة هي اهتمامنا الكبير",
    "سحر اللحظة في كل ضغطة زر",
    "تميزوا بصور لا تُنسى",
    "الفن في خدمة مشاعركم",
    "إضاءة مثالية لجمال طبيعي",
    "نحول أحلامكم إلى واقع مصور",
    "خبرة سنوات في تخليد الأفراح",
    "Maris Photographe: عنوان التميز"
];

// ============================================
// STATE
// ============================================

let isDark = true;
let introSkipped = false;
let currentBgIndex = 0;
let videoExpanded = false;

// ============================================
// DOM ELEMENTS CACHE
// ============================================

const elements = {};

function cacheElements() {
    elements.intro = document.getElementById('intro');
    elements.introText = document.getElementById('intro-text');
    elements.introProgress = document.getElementById('intro-progress');
    elements.skipIntro = document.getElementById('skip-intro');
    elements.mainContent = document.getElementById('main-content');
    elements.bgSlider = document.getElementById('bg-slider');
    elements.galleryGrid = document.getElementById('gallery-grid');
    elements.videoContainer = document.getElementById('video-container');
    elements.lightbox = document.getElementById('lightbox');
    elements.lightboxImg = document.getElementById('lightbox-img');
    elements.closeLightbox = document.getElementById('close-lightbox');
    elements.themeToggle = document.getElementById('theme-toggle');
}

// ============================================
// INTRO SEQUENCE
// ============================================

function initIntro() {
    let currentIdx = 0;
    const total = MARKETING_PHRASES.length;
    
    function showNextPhrase() {
        if (introSkipped || currentIdx >= total) {
            finishIntro();
            return;
        }

        elements.introText.textContent = MARKETING_PHRASES[currentIdx];
        elements.introProgress.style.width = `${((currentIdx + 1) / total) * 100}%`;

        // Use CSS transitions for better performance
        elements.introText.style.opacity = '0';
        elements.introText.style.transform = 'translateY(20px)';
        elements.introText.style.filter = 'blur(10px)';
        
        requestAnimationFrame(() => {
            elements.introText.style.transition = 'all 0.15s ease-out';
            elements.introText.style.opacity = '1';
            elements.introText.style.transform = 'translateY(0)';
            elements.introText.style.filter = 'blur(0)';
        });

        setTimeout(() => {
            if (introSkipped) return;
            
            elements.introText.style.opacity = '0';
            elements.introText.style.transform = 'translateY(-20px)';
            elements.introText.style.filter = 'blur(10px)';
            
            setTimeout(() => {
                currentIdx++;
                showNextPhrase();
            }, 100);
        }, 100);
    }

    function finishIntro() {
        introSkipped = true;
        elements.intro.style.opacity = '0';
        elements.intro.style.pointerEvents = 'none';
        
        setTimeout(() => {
            elements.intro.style.display = 'none';
            elements.mainContent.style.opacity = '1';
            
            // Trigger animations for main content
            animateMainContent();
        }, 1000);
    }

    elements.skipIntro.addEventListener('click', finishIntro);
    
    // Start intro after a short delay
    setTimeout(showNextPhrase, 100);
}

// ============================================
// BACKGROUND SLIDER
// ============================================

function initBackgroundSlider() {
    const imgDiv = elements.bgSlider.querySelector('.bg-image');
    
    function updateBg() {
        if (!imgDiv) return;
        
        imgDiv.style.backgroundImage = `url(${BACKGROUND_IMAGES[currentBgIndex]})`;
        imgDiv.style.opacity = '1';
        imgDiv.style.transform = 'scale(1)';

        setTimeout(() => {
            imgDiv.style.opacity = '0';
            imgDiv.style.transform = 'scale(1.1)';
            
            setTimeout(() => {
                currentBgIndex = (currentBgIndex + 1) % BACKGROUND_IMAGES.length;
                updateBg();
            }, 2000);
        }, 6000);
    }

    // Preload first image
    const img = new Image();
    img.onload = () => {
        imgDiv.style.backgroundImage = `url(${BACKGROUND_IMAGES[0]})`;
        imgDiv.style.opacity = '1';
        imgDiv.style.transform = 'scale(1)';
    };
    img.src = BACKGROUND_IMAGES[0];
    
    // Start slider
    setTimeout(updateBg, 8000);
}

// ============================================
// GALLERY
// ============================================

function initGallery() {
    // Create gallery items
    GALLERY_IMAGES.forEach((url, idx) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.innerHTML = `
            <img src="${url}" alt="Gallery ${idx + 1}" loading="${idx < 6 ? 'eager' : 'lazy'}">
            <div class="gallery-overlay">
                <span class="text-white/30 text-[10px] tracking-[0.5em] uppercase mb-2">Maris Collection</span>
                <h4 class="text-white font-serif text-xl italic tracking-wider">Eternal Love #${idx + 1}</h4>
            </div>
        `;
        
        item.addEventListener('click', () => openLightbox(url));
        elements.galleryGrid.appendChild(item);
    });

    // Lightbox handlers
    elements.closeLightbox.addEventListener('click', closeLightbox);
    elements.lightbox.addEventListener('click', (e) => {
        if (e.target === elements.lightbox) closeLightbox();
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && elements.lightbox.style.display === 'flex') {
            closeLightbox();
        }
    });

    // Intersection Observer for gallery items
    initGalleryObserver();
}

function initGalleryObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '50px'
    });

    document.querySelectorAll('.gallery-item').forEach(item => {
        observer.observe(item);
    });
}

function openLightbox(url) {
    elements.lightboxImg.src = url;
    elements.lightbox.style.display = 'flex';
    
    // Animate in
    elements.lightboxImg.style.transform = 'scale(0.8)';
    elements.lightboxImg.style.opacity = '0';
    
    requestAnimationFrame(() => {
        elements.lightboxImg.style.transition = 'all 0.5s ease-out';
        elements.lightboxImg.style.transform = 'scale(1)';
        elements.lightboxImg.style.opacity = '1';
    });
}

function closeLightbox() {
    elements.lightboxImg.style.transform = 'scale(0.8)';
    elements.lightboxImg.style.opacity = '0';
    
    setTimeout(() => {
        elements.lightbox.style.display = 'none';
        elements.lightboxImg.src = '';
    }, 300);
}

// ============================================
// VIDEO SECTION
// ============================================

function initVideo() {
    elements.videoContainer.addEventListener('click', () => {
        if (videoExpanded) return;
        
        videoExpanded = true;
        elements.videoContainer.innerHTML = `
            <iframe src="${VIDEO_URL}&autoplay=1" 
                    class="w-full h-full" 
                    frameborder="0" 
                    allow="autoplay; fullscreen" 
                    allowfullscreen></iframe>
            <button id="close-video" class="absolute top-4 right-4 w-12 h-12 glass rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-all z-10">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
        `;
        
        // Animate
        elements.videoContainer.style.transform = 'scale(0.95)';
        requestAnimationFrame(() => {
            elements.videoContainer.style.transition = 'transform 0.5s ease-out';
            elements.videoContainer.style.transform = 'scale(1)';
        });
        
        // Close button handler
        document.getElementById('close-video').addEventListener('click', (e) => {
            e.stopPropagation();
            resetVideo();
        });
    });
}

function resetVideo() {
    videoExpanded = false;
    elements.videoContainer.innerHTML = `
        <img src="${VIDEO_THUMBNAIL}" alt="Thumbnail" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" loading="lazy">
        <div class="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-[2px] group-hover:backdrop-blur-0 transition-all duration-700">
            <div class="w-24 h-24 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center shadow-2xl group-hover:bg-white group-hover:text-black transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="ml-1"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
            </div>
        </div>
        <div class="absolute bottom-10 left-10 text-white">
            <p class="text-xs tracking-[0.3em] uppercase opacity-60 mb-2">Click to play</p>
            <h3 class="text-2xl font-serif italic">Watch Cinematic Trailer</h3>
        </div>
    `;
    initVideo();
}

// ============================================
// PARALLAX EFFECT
// ============================================

function initParallax() {
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                const bg = document.querySelector('.bg-image');
                if (bg) {
                    bg.style.transform = `translateY(${scrolled * 0.3}px) scale(1.1)`;
                }
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

// ============================================
// THEME TOGGLE
// ============================================

function initThemeToggle() {
    elements.themeToggle.addEventListener('click', () => {
        isDark = !isDark;
        
        if (isDark) {
            document.body.classList.remove('bg-stone-50');
            document.body.classList.add('bg-black');
            elements.themeToggle.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6 text-yellow-400"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';
        } else {
            document.body.classList.remove('bg-black');
            document.body.classList.add('bg-stone-50');
            elements.themeToggle.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6 text-indigo-400"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
        }
    });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe sections for reveal animations
    document.querySelectorAll('section h2, section p, .glass').forEach(el => {
        el.classList.add('reveal-on-scroll');
        observer.observe(el);
    });
}

// ============================================
// MAIN CONTENT ANIMATIONS
// ============================================

function animateMainContent() {
    // Animate hero elements
    const heroElements = document.querySelectorAll('section:first-child > div > *');
    heroElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            el.style.transition = 'all 0.8s ease-out';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 150);
    });
}

// ============================================
// SMOOTH SCROLL FOR NAV LINKS
// ============================================

function initSmoothScroll() {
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

// ============================================
// PERFORMANCE OPTIMIZATIONS
// ============================================

function initPerformanceOptimizations() {
    // Lazy load images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    imageObserver.unobserve(img);
                }
            });
        }, {
            rootMargin: '100px'
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // Preload critical resources
    const preloadLinks = [
        'https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700&family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap'
    ];
    
    preloadLinks.forEach(href => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'style';
        link.href = href;
        document.head.appendChild(link);
    });
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Cache DOM elements
    cacheElements();
    
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    // Initialize all modules
    initIntro();
    initBackgroundSlider();
    initGallery();
    initVideo();
    initParallax();
    initThemeToggle();
    initScrollAnimations();
    initSmoothScroll();
    initPerformanceOptimizations();
    
    // Log initialization
    console.log('%c Maris Photographe ', 'background: #000; color: #fff; padding: 10px; font-size: 16px; font-weight: bold;');
    console.log('%c Initialized successfully! ', 'background: #fff; color: #000; padding: 5px;');
});

// Handle visibility change for performance
let hiddenStartTime = null;

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        hiddenStartTime = Date.now();
    } else {
        // Resume animations if needed
        if (hiddenStartTime && Date.now() - hiddenStartTime > 1000) {
            // Page was hidden for more than 1 second
            console.log('Page resumed from background');
        }
    }
});
