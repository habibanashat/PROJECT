
        // Global State
        let currentLanguage = 'en';
        let isScrolling = false;

        // Language Toggle Function
        function toggleLanguage() {
            const html = document.documentElement;
            const newLang = currentLanguage === 'en' ? 'ar' : 'en';
            const newDir = newLang === 'ar' ? 'rtl' : 'ltr';
            
            // Update HTML attributes
            html.setAttribute('lang', newLang);
            html.setAttribute('dir', newDir);
            
            // Update current language
            currentLanguage = newLang;
            
            // Update all text content
            updateTextContent();
            
            // Add smooth transition effect
            document.body.style.transition = 'all 0.3s ease';
            setTimeout(() => {
                document.body.style.transition = '';
            }, 300);
        }

        // Update Text Content Based on Language
        function updateTextContent() {
            const elements = document.querySelectorAll('[data-en][data-ar]');
            
            elements.forEach(element => {
                const englishText = element.getAttribute('data-en');
                const arabicText = element.getAttribute('data-ar');
                
                if (currentLanguage === 'en') {
                    element.textContent = englishText;
                } else {
                    element.textContent = arabicText;
                }
            });
            
            // Update form placeholders
            const inputs = document.querySelectorAll('[data-en-placeholder][data-ar-placeholder]');
            inputs.forEach(input => {
                const englishPlaceholder = input.getAttribute('data-en-placeholder');
                const arabicPlaceholder = input.getAttribute('data-ar-placeholder');
                
                if (currentLanguage === 'en') {
                    input.setAttribute('placeholder', englishPlaceholder);
                } else {
                    input.setAttribute('placeholder', arabicPlaceholder);
                }
            });
        }

        // Mobile Menu Toggle
        function toggleMobileMenu() {
            const navMenu = document.getElementById('navMenu');
            navMenu.classList.toggle('active');
        }

        // Navbar Scroll Effect
        function handleNavbarScroll() {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }

        // Scroll Reveal Animation
        function revealOnScroll() {
            const elements = document.querySelectorAll('.fade-in');
            
            elements.forEach(element => {
                const elementTop = element.getBoundingClientRect().top;
                const elementVisible = 150;
                
                if (elementTop < window.innerHeight - elementVisible) {
                    element.classList.add('visible');
                }
            });
        }

        // FAQ Toggle Function
        function toggleFAQ(button) {
            const faqItem = button.parentElement;
            const isActive = faqItem.classList.contains('active');
            
            // Close all other FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });
            
            // Toggle current item
            if (!isActive) {
                faqItem.classList.add('active');
            }
        }

        // Portfolio Modal (Placeholder Function)
        function openPortfolioModal(projectName) {
            alert(`Opening ${projectName} details. In a real implementation, this would show a detailed modal with project information, images, and case study details.`);
        }

        // WhatsApp Integration
        function openWhatsApp() {
            const phoneNumber = '01098203270'; // Replace with actual WhatsApp number
            const message = encodeURIComponent(
                currentLanguage === 'en' 
                    ? 'Hello! I\'m interested in your services.' 
                    : 'مرحباً! أنا مهتم بخدماتكم.'
            );
            const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;
            window.open(whatsappURL, '_blank');
        }

        // Contact Form Submission
        function submitForm(event) {
            event.preventDefault();
            
            const submitBtn = event.target.querySelector('button[type="submit"]');
            const submitText = submitBtn.querySelector('.submit-text');
            const loadingElement = submitBtn.querySelector('.loading');
            
            // Show loading state
            submitText.classList.add('hidden');
            loadingElement.classList.remove('hidden');
            submitBtn.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                // Hide loading state
                loadingElement.classList.add('hidden');
                submitText.classList.remove('hidden');
                submitBtn.disabled = false;
                
                // Show success message
                const successMessage = currentLanguage === 'en' 
                    ? 'Thank you! Your message has been sent successfully.' 
                    : 'شكراً لك! تم إرسال رسالتك بنجاح.';
                alert(successMessage);
                
                // Reset form
                event.target.reset();
            }, 2000);
        }

        // Smooth Scrolling for Navigation Links
        function initSmoothScrolling() {
            const navLinks = document.querySelectorAll('a[href^="#"]');
            
            navLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    const targetSection = document.querySelector(targetId);
                    
                    if (targetSection) {
                        const navbarHeight = document.querySelector('.navbar').offsetHeight;
                        const targetPosition = targetSection.offsetTop - navbarHeight;
                        
                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                        
                        // Close mobile menu if open
                        document.getElementById('navMenu').classList.remove('active');
                    }
                });
            });
        }

        // Throttle Function for Performance
        function throttle(func, limit) {
            let inThrottle;
            return function() {
                const args = arguments;
                const context = this;
                if (!inThrottle) {
                    func.apply(context, args);
                    inThrottle = true;
                    setTimeout(() => inThrottle = false, limit);
                }
            };
        }

        // Initialize Everything
        document.addEventListener('DOMContentLoaded', function() {
            // Initialize smooth scrolling
            initSmoothScrolling();
            
            // Add scroll event listeners
            window.addEventListener('scroll', throttle(() => {
                handleNavbarScroll();
                revealOnScroll();
            }, 20));
            
            // Initial reveal check
            revealOnScroll();
            
            // Close mobile menu when clicking outside
            document.addEventListener('click', function(e) {
                const navMenu = document.getElementById('navMenu');
                const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
                
                if (!navMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                    navMenu.classList.remove('active');
                }
            });
            
            // Add loading animation to elements
            setTimeout(() => {
                document.body.style.opacity = '1';
            }, 100);
        });

        // Handle Window Resize
        window.addEventListener('resize', throttle(() => {
            // Recalculate scroll positions if needed
            revealOnScroll();
        }, 250));

        // Preload Critical Images
        function preloadImages() {
            const imageUrls = [
                'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200',
                'https://images.pexels.com/photos/3184298/pexels-photo-3184298.jpeg?auto=compress&cs=tinysrgb&w=800',
                'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800',
                'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
                'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800'
            ];
            
            imageUrls.forEach(url => {
                const img = new Image();
                img.src = url;
            });
        }

        // Initialize image preloading
        preloadImages();
