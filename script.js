/* -------------------------------------------------------------
   SILVER CROWN HIGH SCHOOL - VANILLA JAVASCRIPT
   ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {

    /* =========================================================
       1. MOBILE MENU TOGGLE
       ========================================================= */
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Prevent body scrolling when mobile menu is open
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    };

    hamburger.addEventListener('click', toggleMenu);

    // Close menu when a navigation link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });


    /* =========================================================
       2. STICKY NAVBAR SHADOW ON SCROLL
       ========================================================= */
    const header = document.querySelector('.main-header');
    const topBar = document.querySelector('.top-contact-bar');
    
    const handleScrollHeader = () => {
        const threshold = topBar ? topBar.offsetHeight : 40;
        if (window.scrollY > threshold) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScrollHeader);
    handleScrollHeader(); // Run on load in case page starts scrolled


    /* =========================================================
       3. BACK TO TOP BUTTON
       ========================================================= */
    const backToTopBtn = document.getElementById('backToTop');

    const handleScrollBackToTop = () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    };

    window.addEventListener('scroll', handleScrollBackToTop);
    handleScrollBackToTop();

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });


    /* =========================================================
       4. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
       ========================================================= */
    const revealItems = document.querySelectorAll('.reveal-hidden');

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add class to reveal element
                entry.target.classList.add('reveal-visible');
                // Remove observer since item is already revealed
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserverOption = {
        root: null, // Viewport
        threshold: 0.15, // Trigger when 15% of element is visible
        rootMargin: '0px 0px -50px 0px' // Offset trigger point slightly
    };

    const revealObserver = new IntersectionObserver(revealCallback, revealObserverOption);

    revealItems.forEach(item => {
        revealObserver.observe(item);
    });


    /* =========================================================
       5. ACTIVE MENU HIGHLIGHT DURING SCROLL
       ========================================================= */
    const sections = document.querySelectorAll('section, header');
    const navItems = document.querySelectorAll('.nav-link');

    const scrollActiveCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                navItems.forEach(item => {
                    item.classList.remove('active');
                    const href = item.getAttribute('href');
                    
                    if (href === `#${id}`) {
                        item.classList.add('active');
                    }
                });
            }
        });
    };

    const scrollActiveObserverOption = {
        root: null,
        threshold: 0.25, // Element occupies 25% of viewport
        rootMargin: '-20% 0px -60% 0px' // Focus checking range in center of screen
    };

    const scrollActiveObserver = new IntersectionObserver(scrollActiveCallback, scrollActiveObserverOption);

    sections.forEach(section => {
        if (section.getAttribute('id')) {
            scrollActiveObserver.observe(section);
        }
    });


    /* =========================================================
       6. CONTACT FORM VALIDATION & WHATSAPP REDIRECT
       ========================================================= */
    const enquiryForm = document.getElementById('enquiryForm');
    const parentName = document.getElementById('parentName');
    const phoneNumber = document.getElementById('phoneNumber');
    const studentClass = document.getElementById('studentClass');
    const enquiryMessage = document.getElementById('enquiryMessage');
    const successToast = document.getElementById('successToast');

    // Live validation resets on input
    parentName.addEventListener('input', () => {
        parentName.parentElement.classList.remove('has-error');
    });
    phoneNumber.addEventListener('input', () => {
        phoneNumber.parentElement.classList.remove('has-error');
    });
    studentClass.addEventListener('change', () => {
        studentClass.parentElement.classList.remove('has-error');
    });

    enquiryForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Stop default form submit

        let isValid = true;

        // 1. Validate Parent Name
        const nameVal = parentName.value.trim();
        if (nameVal.length < 3) {
            parentName.parentElement.classList.add('has-error');
            isValid = false;
        } else {
            parentName.parentElement.classList.remove('has-error');
        }

        // 2. Validate Phone Number (10 digit format check)
        const phoneVal = phoneNumber.value.trim().replace(/\D/g, ''); // Extract only digits
        if (phoneVal.length !== 10) {
            phoneNumber.parentElement.classList.add('has-error');
            isValid = false;
        } else {
            phoneNumber.parentElement.classList.remove('has-error');
        }

        // 3. Validate Student Class Selection
        const classVal = studentClass.value;
        if (!classVal) {
            studentClass.parentElement.classList.add('has-error');
            isValid = false;
        } else {
            studentClass.parentElement.classList.remove('has-error');
        }

        // Check if validations passed
        if (isValid) {
            // Show Success Notification inside form
            successToast.classList.add('active');

            // Format WhatsApp Enquiry Text message
            const rawMessage = enquiryMessage.value.trim() || 'No additional message provided.';
            
            const messageBody = `Hello Silver Crown High School, I would like to make an admission enquiry.

Here are the details:
- Parent Name: ${nameVal}
- Phone Number: ${phoneVal}
- Student Class Grade: ${classVal}
- Message: ${rawMessage}`;

            const encodedMessage = encodeURIComponent(messageBody);
            const whatsappUrl = `https://wa.me/918008800580?text=${encodedMessage}`;

            // Reset the form values
            enquiryForm.reset();

            // Redirect to WhatsApp after 2 seconds delay
            setTimeout(() => {
                successToast.classList.remove('active');
                window.open(whatsappUrl, '_blank');
            }, 2000);
        }
    });

});
