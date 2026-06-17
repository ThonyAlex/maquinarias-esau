// ========================================
// MAQUINARIAS ESAÚ - Funcionalidades JavaScript
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initMenu();
    initScrollTop();
    initScrollAnimations();
    initCounters();
    initModals();
    initFilters();
    initLightbox();
    initForms();
});

// ========================================
// LOADER INICIAL
// ========================================
function initLoader() {
    const loader = document.querySelector('.loader');
    if (!loader) return;

    const hideLoader = () => {
        loader.classList.add('hidden');
    };

    if (document.readyState === 'complete') {
        setTimeout(hideLoader, 800);
    } else {
        window.addEventListener('load', () => setTimeout(hideLoader, 800));
    }
}

// ========================================
// MENÚ NAVEGACIÓN
// ========================================
function initMenu() {
    const header = document.querySelector('header');
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('nav ul');
    const navOverlay = document.getElementById('navOverlay');
    const navLinks = document.querySelectorAll('nav a');

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
    });

    const hasHero = document.querySelector('.hero');

    const updateHeader = () => {
        if (!header) return;
        if (!hasHero || window.scrollY > 80) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });

    if (!menuToggle || !navMenu) return;

    const closeMenu = () => {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menú');
        document.body.classList.remove('menu-open');
        if (navOverlay) navOverlay.classList.remove('active');
    };

    const openMenu = () => {
        navMenu.classList.add('active');
        menuToggle.classList.add('active');
        menuToggle.setAttribute('aria-expanded', 'true');
        menuToggle.setAttribute('aria-label', 'Cerrar menú');
        document.body.classList.add('menu-open');
        if (navOverlay) navOverlay.classList.add('active');
    };

    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        if (navMenu.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    if (navOverlay) {
        navOverlay.addEventListener('click', closeMenu);
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            closeMenu();
        }
    });
}

// ========================================
// BOTÓN VOLVER ARRIBA
// ========================================
function initScrollTop() {
    const scrollTopBtn = document.querySelector('.scroll-top');
    if (!scrollTopBtn) return;

    window.addEventListener('scroll', () => {
        scrollTopBtn.classList.toggle('visible', window.scrollY > 500);
    }, { passive: true });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ========================================
// ANIMACIONES AL HACER SCROLL
// ========================================
function initScrollAnimations() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    if (elements.length === 0) return;

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animated');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
        );
        elements.forEach(element => observer.observe(element));
    } else {
        elements.forEach(element => element.classList.add('animated'));
    }
}

// ========================================
// CONTADORES ANIMADOS
// ========================================
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    if (counters.length === 0) return;

    let animated = false;

    const animateCounters = () => {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target') || '0', 10);
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.textContent = `+${target}`;
                    clearInterval(timer);
                } else {
                    counter.textContent = `+${Math.floor(current)}`;
                }
            }, 16);
        });
    };

    const statsSection = document.querySelector('.stats-section');
    if (statsSection && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !animated) {
                        animateCounters();
                        animated = true;
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.3 }
        );
        observer.observe(statsSection);
    } else {
        animateCounters();
    }
}

// ========================================
// MODAL DETALLES MAQUINARIA
// ========================================
function initModals() {
    const modal = document.getElementById('machineryModal');
    if (!modal) return;

    const modalClose = modal.querySelector('.modal-close');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalSpecs = document.getElementById('modalSpecs');

    // Nuevo: abrir modal tomando los datos directamente desde la tarjeta `.machinery-card`
    const openModalFromCard = (card) => {
        if (!card) return;
        const imgEl = card.querySelector('.machinery-image img');
        const titleEl = card.querySelector('.machinery-info h3');
        const descEl = card.querySelector('.machinery-info p');
        const capacityEl = card.querySelector('.machinery-capacity');

        if (modalTitle) modalTitle.textContent = titleEl ? titleEl.textContent.trim() : '';
        if (modalImage) {
            modalImage.src = imgEl ? imgEl.src : '';
            modalImage.alt = imgEl ? (imgEl.alt || (titleEl ? titleEl.textContent.trim() : '')) : '';
        }
        if (modalDescription) modalDescription.textContent = descEl ? descEl.textContent.trim() : '';
        if (modalSpecs) {
            modalSpecs.innerHTML = capacityEl ? `<li><strong>Capacidad:</strong> ${capacityEl.textContent.trim()}</li>` : '';
        }

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        if (modalClose) modalClose.focus();
    };

    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    // Asignar listeners a botones con data-machinery pero extraer datos desde la tarjeta padre
    document.querySelectorAll('[data-machinery]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = btn.closest('.machinery-card');
            if (card) {
                openModalFromCard(card);
            } else {
                // Fallback: si no hay tarjeta padre, intentar abrir por atributo (buscar otra tarjeta con el mismo tipo)
                const type = btn.getAttribute('data-machinery');
                if (type) {
                    const otherBtn = document.querySelector(`.machinery-card [data-machinery="${type}"]`);
                    const otherCard = otherBtn ? otherBtn.closest('.machinery-card') : null;
                    if (otherCard) openModalFromCard(otherCard);
                }
            }
        });
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
    });
}

// ========================================
// FILTROS (PROYECTOS Y GALERÍA)
// ========================================
function initFilters() {
    const setupFilters = (filterSelector, itemSelector, filterAttribute) => {
        const filterBtns = document.querySelectorAll(filterSelector);
        const items = document.querySelectorAll(itemSelector);

        if (filterBtns.length === 0 || items.length === 0) return;

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                items.forEach(item => {
                    const show = filterValue === 'todos' || item.getAttribute(filterAttribute) === filterValue;
                    item.classList.toggle('hidden', !show);
                    if (show) item.classList.add('animated');
                });
            });
        });
    };

    setupFilters('.filter-btn', '.project-card', 'data-category');
    setupFilters('.gallery-filter-btn', '.gallery-item', 'data-category');
}

// ========================================
// LIGHTBOX GALERÍA
// ========================================
function initLightbox() {
    const lightbox = document.getElementById('galleryLightbox');
    if (!lightbox) return;

    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxClose = lightbox.querySelector('.lightbox-close');
    const lightboxPrev = lightbox.querySelector('.lightbox-prev');
    const lightboxNext = lightbox.querySelector('.lightbox-next');
    const galleryItems = document.querySelectorAll('.gallery-item:not(.hidden)');

    if (galleryItems.length === 0) return;

    let currentIndex = 0;
    let visibleItems = Array.from(document.querySelectorAll('.gallery-item'));

    const getVisibleImages = () => {
        return visibleItems
            .filter(item => !item.classList.contains('hidden'))
            .map(item => {
                const img = item.querySelector('img');
                return { src: img ? img.src : '', alt: img ? img.alt : '' };
            });
    };

    const openLightbox = (index) => {
        const images = getVisibleImages();
        if (images.length === 0) return;
        currentIndex = index;
        if (lightboxImage) {
            lightboxImage.src = images[currentIndex].src;
            lightboxImage.alt = images[currentIndex].alt;
        }
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        if (lightboxClose) lightboxClose.focus();
    };

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    };

    const showPrev = () => {
        const images = getVisibleImages();
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        if (lightboxImage) {
            lightboxImage.src = images[currentIndex].src;
            lightboxImage.alt = images[currentIndex].alt;
        }
    };

    const showNext = () => {
        const images = getVisibleImages();
        currentIndex = (currentIndex + 1) % images.length;
        if (lightboxImage) {
            lightboxImage.src = images[currentIndex].src;
            lightboxImage.alt = images[currentIndex].alt;
        }
    };

    visibleItems.forEach((item) => {
        item.addEventListener('click', () => {
            const images = getVisibleImages();
            const img = item.querySelector('img');
            const index = images.findIndex(i => i.src === (img ? img.src : ''));
            openLightbox(index >= 0 ? index : 0);
        });
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', showPrev);
    if (lightboxNext) lightboxNext.addEventListener('click', showNext);

    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showPrev();
        if (e.key === 'ArrowRight') showNext();
    });
}

// ========================================
// VALIDACIÓN DE FORMULARIOS
// ========================================
const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const validatePhone = (phone) => /^[\d\s\-+()]{7,}$/.test(phone);

const validateForm = (form) => {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');

    inputs.forEach(input => {
        const errorEl = input.parentElement.querySelector('.error');
        if (errorEl) errorEl.remove();
        input.classList.remove('error-input');

        let hasError = false;
        let errorMessage = '';

        if (!input.value.trim()) {
            hasError = true;
            errorMessage = 'Este campo es obligatorio';
        } else if (input.type === 'email' && !validateEmail(input.value)) {
            hasError = true;
            errorMessage = 'Ingrese un correo válido';
        } else if (input.name === 'telefono' && !validatePhone(input.value)) {
            hasError = true;
            errorMessage = 'Ingrese un teléfono válido';
        }

        if (hasError) {
            isValid = false;
            input.classList.add('error-input');
            const error = document.createElement('div');
            error.className = 'error';
            error.textContent = errorMessage;
            input.parentElement.appendChild(error);
        }
    });

    return isValid;
};

function initForms() {
    const setupForm = (formId) => {
        const form = document.getElementById(formId);
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            if (validateForm(form)) {
                const successMessage = form.parentElement.querySelector('.success-message') ||
                                       form.querySelector('.success-message');
                if (successMessage) {
                    successMessage.classList.add('show');
                    form.reset();
                    setTimeout(() => successMessage.classList.remove('show'), 5000);
                }
            }
        });
    };

    setupForm('quoteForm');
    setupForm('contactForm');
}
