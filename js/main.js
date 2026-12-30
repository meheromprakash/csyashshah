// =========================================
// CA/CS FIRM WEBSITE - MAIN JAVASCRIPT
// Professional, Clean, Conversion-Focused
// =========================================

// ===== MOBILE NAVIGATION =====
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');
const header = document.getElementById('header');

// Toggle mobile menu
if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking nav links
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // Ignore if it's a dropdown toggle/menu trigger (should stay open to show sub-items)
        if (link.classList.contains('services-toggle') ||
            link.classList.contains('dropdown-toggle') ||
            link.classList.contains('compact-toggle')) {
            return;
        }

        mobileToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===== HEADER SCROLL EFFECT =====
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ===== SMOOTH SCROLLING FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed header
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ===== LEGACY FORM HANDLERS (Replaced by Unified WhatsApp Handler) =====
// Note: Individual form handlers have been replaced by the unified WhatsApp
// message generation system. Forms now automatically redirect to WhatsApp.

// ===== CAREER FORM HANDLING =====
// ===== CAREER FORM HANDLING =====
// Web3Forms handles submission directly via HTML action
// const careerForm = document.getElementById('careerForm');
// if (careerForm) {
//     careerForm.addEventListener('submit', async (e) => {
//         // Allow default form submission to Web3Forms
//         // e.preventDefault();
//         const submitBtn = careerForm.querySelector('button[type="submit"]');
//         submitBtn.innerHTML = 'Submitting...';
//         submitBtn.disabled = true;
//     });
// }

// ===== FADE-IN ANIMATION ON SCROLL =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all service cards and sections
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.service-card, .section-header');
    animateElements.forEach(el => observer.observe(el));
});



// ===== ACTIVE NAV LINK HIGHLIGHTING =====
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
navLinks.forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage) {
        link.classList.add('active');
    } else {
        link.classList.remove('active');
    }
});

// ===== WHATSAPP CLICK TRACKING =====
const whatsappLinks = document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp"]');
whatsappLinks.forEach(link => {
    link.addEventListener('click', () => {
        console.log('WhatsApp link clicked');
        // Add analytics tracking here if needed
    });
});

// ===== PHONE CLICK TRACKING =====
const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
phoneLinks.forEach(link => {
    link.addEventListener('click', () => {
        console.log('Phone link clicked');
        // Add analytics tracking here if needed
    });
});

// ===== UNIFIED WHATSAPP FORM HANDLER =====
// Configuration
const WHATSAPP_CONFIG = {
    phoneNumber: '919157528232', // WhatsApp number without + or spaces
    greeting: 'Hello,\n\n'
};

/**
 * Extract service name from page title or URL
 */
function getServiceName() {
    // Try to get from page title first
    const pageTitle = document.title;

    // Remove common suffixes from title
    const cleanTitle = pageTitle
        .replace(/\s*-\s*Expert\s+CS\s*&\s*CA\s+Services.*$/i, '')
        .replace(/\s*-\s*.*CS\s*&?\s*CA.*$/i, '')
        .replace(/\|\s*.*$/i, '')
        .trim();

    // If we're on a service page (in /services/ directory)
    if (window.location.pathname.includes('/services/')) {
        return cleanTitle;
    }

    return null;
}

/**
 * Detect if form is a career application form
 */
function isCareerForm(form) {
    // Check for career-specific fields
    const hasPositionField = form.querySelector('[name="position"], [id*="position"], [name*="position"]');
    const hasResumeField = form.querySelector('[type="file"][name="resume"], [name*="resume"]');
    return !!(hasPositionField || hasResumeField);
}

/**
 * Extract form data intelligently
 */
function extractFormData(form) {
    const formData = {};

    // Get all input, select, and textarea elements
    const fields = form.querySelectorAll('input:not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="submit"]), select, textarea');

    fields.forEach(field => {
        const name = field.name || field.id;
        const value = field.value.trim();

        // Skip empty fields and submit buttons
        if (!name || !value || field.type === 'submit') return;

        // Store with a clean label
        const label = getFieldLabel(field);
        if (label && value) {
            formData[label] = value;
        }
    });

    return formData;
}

/**
 * Get human-readable label for a field
 */
function getFieldLabel(field) {
    const name = field.name || field.id;

    // Common field mappings
    const fieldMappings = {
        'fullName': 'Name',
        'name': 'Name',
        'contactName': 'Name',
        'queryName': 'Name',
        'email': 'Email',
        'contactEmail': 'Email',
        'queryEmail': 'Email',
        'mobile': 'Mobile',
        'phone': 'Mobile',
        'contactPhone': 'Mobile',
        'queryPhone': 'Mobile',
        'city': 'City',
        'queryCity': 'City',
        'service': 'Service Required',
        'category': 'Category',
        'queryCategory': 'Category',
        'subject': 'Subject',
        'contactSubject': 'Subject',
        'querySubject': 'Subject',
        'message': 'Message',
        'contactMessage': 'Message',
        'queryMessage': 'Message',
        'company': 'Company Name',
        'queryCompany': 'Company Name',
        'position': 'Position Applied For',
        'experience': 'Experience',
        'qualification': 'Qualification'
    };

    // Return mapped label or clean up the field name
    if (fieldMappings[name]) {
        return fieldMappings[name];
    }

    // Try to get label from associated <label> element
    const labelElement = document.querySelector(`label[for="${field.id}"]`);
    if (labelElement) {
        return labelElement.textContent.replace(/\*/g, '').trim();
    }

    // Convert camelCase or snake_case to Title Case
    return name
        .replace(/([A-Z])/g, ' $1')
        .replace(/_/g, ' ')
        .trim()
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
}

/**
 * Build WhatsApp message based on form type and data
 */
function buildWhatsAppMessage(formData, isCareer) {
    let message = WHATSAPP_CONFIG.greeting;

    if (isCareer) {
        // Career form format
        message += 'I am applying through your website career section.\n\n';

        // Prioritize career-specific fields
        const careerOrder = ['Name', 'Email', 'Mobile', 'Position Applied For', 'Experience', 'Qualification'];

        careerOrder.forEach(field => {
            if (formData[field]) {
                message += `${field}: ${formData[field]}\n`;
            }
        });

        message += '\nPlease let me know the next steps.';
    } else {
        // Regular contact/quote form format
        message += 'I would like to get in touch through your website. Please find my details below:\n\n';

        // Check if we should auto-fill service name from page
        const serviceName = getServiceName();
        if (serviceName && !formData['Service Required']) {
            formData['Service Required'] = serviceName;
        }

        // Prioritize common fields
        const fieldOrder = ['Name', 'Email', 'Mobile', 'City', 'Company Name', 'Service Required', 'Category', 'Subject', 'Message'];

        fieldOrder.forEach(field => {
            if (formData[field]) {
                message += `${field}: ${formData[field]}\n`;
            }
        });

        // Add any remaining fields that weren't in the priority list
        Object.keys(formData).forEach(field => {
            if (!fieldOrder.includes(field)) {
                message += `${field}: ${formData[field]}\n`;
            }
        });

        message += '\nLooking forward to your response.';
    }

    return message;
}

/**
 * Open WhatsApp with the constructed message
 */
function openWhatsApp(message) {
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${WHATSAPP_CONFIG.phoneNumber}?text=${encodedMessage}`;

    // Open in new tab
    window.open(whatsappURL, '_blank');
}

/**
 * Global form submission handler
 */
function handleFormSubmitWithWhatsApp(e) {
    const form = e.target;

    // Check if form is valid (HTML5 validation)
    if (!form.checkValidity()) {
        // Let the browser handle validation display
        return;
    }

    // Prevent default form submission
    e.preventDefault();

    // Extract form data
    const formData = extractFormData(form);

    // Determine form type
    const isCareer = isCareerForm(form);

    // Build WhatsApp message
    const message = buildWhatsAppMessage(formData, isCareer);

    // Open WhatsApp
    openWhatsApp(message);

    // Show success feedback
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = 'Redirecting to WhatsApp...';
        submitBtn.disabled = true;

        // Reset button after a short delay
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;

            // Optionally reset form
            // form.reset();
        }, 2000);
    }
}

/**
 * Initialize WhatsApp handler for all forms
 */
document.addEventListener('DOMContentLoaded', () => {
    // Find all forms on the page
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
        // Skip if form already has a submit handler that should be preserved
        // or if it's specifically marked to not use WhatsApp
        if (form.hasAttribute('data-no-whatsapp')) {
            return;
        }

        // Add submit event listener
        form.addEventListener('submit', handleFormSubmitWithWhatsApp);
    });

    console.log(`WhatsApp form handler initialized for ${forms.length} form(s)`);
});





// ===== FAQ ACCORDION =====
document.addEventListener('DOMContentLoaded', () => {
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length > 0) {
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            if (question) {
                question.addEventListener('click', () => {
                    // Close other FAQs (accordion mode - one open at a time)
                    faqItems.forEach(otherItem => {
                        if (otherItem !== item) {
                            otherItem.classList.remove('active');
                        }
                    });
                    // Toggle current FAQ
                    item.classList.toggle('active');
                });
            }
        });
    }
});

// ===== CONSOLE MESSAGE =====
// ===== MEGA MENU LOGIC =====
document.addEventListener('DOMContentLoaded', () => {
    const servicesNavItem = document.querySelector('.nav-item-services');
    const categoryItems = document.querySelectorAll('.mega-category-item');
    const servicesLink = document.querySelector('.services-toggle'); // Should be added to HTML

    // 1. Desktop: Default Active State (First Category)
    if (categoryItems.length > 0 && window.innerWidth > 968) {
        // Find if any is already active, if not make first active
        if (!document.querySelector('.mega-category-item.active')) {
            categoryItems[0].classList.add('active');
        }
    }

    // 2. Desktop: Hover Interaction
    categoryItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            if (window.innerWidth > 968) {
                // Remove active from all others
                categoryItems.forEach(i => i.classList.remove('active'));
                // Add to current
                item.classList.add('active');
            }
        });
    });

    // 3. Mobile: Main Services Toggle
    if (servicesLink) {
        servicesLink.addEventListener('click', (e) => {
            if (window.innerWidth <= 968) {
                e.preventDefault(); // Prevent navigation on mobile

                // Toggle Main Menu
                const isOpening = !servicesNavItem.classList.contains('active');
                servicesNavItem.classList.toggle('active');

                // If opening (or closing), reset state of inner items to be closed?
                // User Request: "all the main services dropdown menu should be closed"
                // This implies a reset. 
                categoryItems.forEach(i => i.classList.remove('active'));
            }
        });
    }

    // 4. Mobile: Category Accordion Toggle
    categoryItems.forEach(item => {
        const link = item.querySelector('.mega-category-link');
        if (link) {
            link.addEventListener('click', (e) => {
                if (window.innerWidth <= 968) {
                    // e.preventDefault(); // It's a div now, but if it were a link
                    e.stopPropagation(); // Prevent bubbling to parent

                    // Toggle current item
                    const verifyActive = item.classList.contains('active');

                    // Optional: Close others (True Accordion)
                    categoryItems.forEach(i => i.classList.remove('active'));

                    if (!verifyActive) {
                        item.classList.add('active');
                    }
                }
            });
        }
    });

    // 5. Handle Resize (Reset states if switching viewports)
    window.addEventListener('resize', () => {
        if (window.innerWidth > 968) {
            // Ensure one is active
            if (!document.querySelector('.mega-category-item.active') && categoryItems.length > 0) {
                categoryItems[0].classList.add('active');
            }
            // Remove mobile active class from main nav
            if (servicesNavItem) servicesNavItem.classList.remove('active');

            // Reset simple dropdowns
            document.querySelectorAll('.nav-item-dropdown').forEach(item => {
                item.classList.remove('active');
            });
        }
    });

    // 6. Mobile: Simple Dropdown Toggle (About Us etc)
    const simpleDropdowns = document.querySelectorAll('.nav-item-dropdown');
    simpleDropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('.dropdown-toggle');
        if (toggle) {
            toggle.addEventListener('click', (e) => {
                if (window.innerWidth <= 968) {
                    e.preventDefault();
                    // Close others if needed (optional)
                    simpleDropdowns.forEach(d => {
                        if (d !== dropdown) d.classList.remove('active');
                    });
                    dropdown.classList.toggle('active');
                }
            });
        }
    });
});

// ===== COMPACT MEGA MENU LOGIC (3-WAY SPLIT) =====
document.addEventListener('DOMContentLoaded', () => {
    const compactDropdowns = document.querySelectorAll('.nav-item-compact-dropdown');

    // Helper to reorganize for mobile
    function handleMobileReorg() {
        if (window.innerWidth <= 991) {
            compactDropdowns.forEach(dropdown => {
                const catItems = dropdown.querySelectorAll('.compact-cat-item');
                catItems.forEach(item => {
                    // Remove initial active states for mobile accordion (start collapsed)
                    item.classList.remove('active');

                    const target = item.getAttribute('data-target');
                    const subgroup = dropdown.querySelector(`#${target}`);
                    if (subgroup) {
                        subgroup.classList.remove('active');
                        // Move subgroup under item for mobile accordion
                        if (subgroup.parentElement.classList.contains('compact-right')) {
                            item.appendChild(subgroup);
                        }
                    }
                });
            });
        } else {
            // Restore for desktop
            compactDropdowns.forEach(dropdown => {
                const compactRight = dropdown.querySelector('.compact-right');
                const catItems = dropdown.querySelectorAll('.compact-cat-item');

                catItems.forEach((item, index) => {
                    const subgroup = item.querySelector('.compact-sub-group');
                    if (subgroup && compactRight) {
                        compactRight.appendChild(subgroup);
                    }

                    // Desktop: Ensure at least the first item is active for each dropdown
                    if (index === 0) {
                        item.classList.add('active');
                        if (subgroup) subgroup.classList.add('active');
                    }
                });
            });
        }
    }

    // Initial check
    handleMobileReorg();
    window.addEventListener('resize', handleMobileReorg);

    compactDropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('.compact-toggle');
        const megaMenu = dropdown.querySelector('.mega-menu-compact');
        const catItems = dropdown.querySelectorAll('.compact-cat-item');
        const subGroups = dropdown.querySelectorAll('.compact-sub-group');

        // Desktop: Hover Interaction for Left Categories
        catItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                if (window.innerWidth > 991) {
                    const target = item.getAttribute('data-target');

                    // Update active category
                    catItems.forEach(ci => ci.classList.remove('active'));
                    item.classList.add('active');

                    // Update active sub-group
                    subGroups.forEach(sg => sg.classList.remove('active'));
                    const activeGroup = dropdown.querySelector(`#${target}`);
                    if (activeGroup) activeGroup.classList.add('active');
                }
            });
        });

        // Desktop: Keep dropdown open when hovering inside it
        if (megaMenu) {
            dropdown.addEventListener('mouseenter', () => {
                if (window.innerWidth > 991) {
                    dropdown.classList.add('hover-active');
                }
            });

            dropdown.addEventListener('mouseleave', () => {
                if (window.innerWidth > 991) {
                    dropdown.classList.remove('hover-active');
                }
            });
        }

        // Mobile: Toggle Mega Menu
        if (toggle) {
            toggle.addEventListener('click', (e) => {
                if (window.innerWidth <= 991) {
                    e.preventDefault();
                    e.stopPropagation();

                    const isActive = dropdown.classList.contains('active');

                    // Close all other compact menus
                    compactDropdowns.forEach(d => {
                        d.classList.remove('active');
                        // Also collapse internal categories when closing the main menu
                        d.querySelectorAll('.compact-cat-item').forEach(ci => ci.classList.remove('active'));
                        d.querySelectorAll('.compact-sub-group').forEach(sg => sg.classList.remove('active'));
                    });

                    if (!isActive) {
                        dropdown.classList.add('active');
                    }
                }
            });
        }

        // Mobile: Accordion for Categories
        catItems.forEach(item => {
            const catLink = item.querySelector('.compact-cat-link');
            // Listen on the cat item click
            item.addEventListener('click', (e) => {
                if (window.innerWidth <= 991) {
                    // If the click happened on a sub-link, don't toggle the accordion
                    if (e.target.closest('.compact-sub-link')) return;

                    e.preventDefault();
                    e.stopPropagation();

                    const subgroup = item.querySelector('.compact-sub-group');
                    const isItemActive = item.classList.contains('active');

                    // Close other categories in the SAME dropdown (exclusive accordion)
                    catItems.forEach(ci => {
                        if (ci !== item) {
                            ci.classList.remove('active');
                            const otherSg = ci.querySelector('.compact-sub-group');
                            if (otherSg) otherSg.classList.remove('active');
                        }
                    });

                    // Toggle current item
                    if (isItemActive) {
                        item.classList.remove('active');
                        if (subgroup) subgroup.classList.remove('active');
                    } else {
                        item.classList.add('active');
                        if (subgroup) subgroup.classList.add('active');
                    }
                }
            });
        });
    });
});
