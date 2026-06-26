/**
 * Excellence Contabilidade - Main Script
 */

document.addEventListener('DOMContentLoaded', () => {
    // === Variables ===
    const header = document.getElementById('header');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');
    const contactForm = document.getElementById('contactForm');
    
    // === Sticky Header & Scroll To Top Visibility ===
    window.addEventListener('scroll', () => {
        // Header
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            if(window.scrollY <= 10) {
                 header.classList.remove('scrolled');
            }
        }
        
        // Scroll to Top Button
        if (window.scrollY > 500) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
        
        // Active Nav Link updating on scroll
        updateActiveNavLink();
    });
    
    // === Mobile Menu Toggle ===
    mobileMenuToggle.addEventListener('click', () => {
        navbar.classList.toggle('active');
        const icon = mobileMenuToggle.querySelector('i');
        
        if (navbar.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
            document.body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
            document.body.style.overflow = '';
        }
    });
    
    // === Close mobile menu when a link is clicked ===
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('active');
            const icon = mobileMenuToggle.querySelector('i');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
            document.body.style.overflow = '';
        });
    });
    
    // === Scroll To Top Action ===
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // === Active Nav Link Highlighter ===
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.scrollY;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    // === Contact Form Validation & Simulation ===
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = document.getElementById('submitBtn');
            const feedbackDiv = document.getElementById('formFeedback');
            const btnText = submitBtn.querySelector('span');
            const btnIcon = submitBtn.querySelector('i');
            
            // Basic validation
            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();
            const telefone = document.getElementById('telefone').value.trim();
            const mensagem = document.getElementById('mensagem').value.trim();
            
            if (!nome || !email || !telefone || !mensagem) {
                showFeedback('Por favor, preencha todos os campos.', 'error');
                return;
            }
            
            // Email format basic check
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showFeedback('Por favor, insira um e-mail válido.', 'error');
                return;
            }
            
            // Loading State
            submitBtn.disabled = true;
            btnText.textContent = 'Enviando...';
            btnIcon.classList.remove('fa-paper-plane');
            btnIcon.classList.add('fa-spinner', 'fa-spin');
            
            // Simulate API Request (2 seconds)
            setTimeout(() => {
                // Success State
                showFeedback('Mensagem enviada com sucesso! Nossa equipe entrará em contato em breve.', 'success');
                contactForm.reset();
                
                // Reset Button
                submitBtn.disabled = false;
                btnText.textContent = 'Enviar Mensagem';
                btnIcon.classList.remove('fa-spinner', 'fa-spin');
                btnIcon.classList.add('fa-paper-plane');
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    feedbackDiv.classList.add('hidden');
                }, 5000);
                
            }, 2000);
        });
        
        function showFeedback(message, type) {
            const feedbackDiv = document.getElementById('formFeedback');
            feedbackDiv.textContent = message;
            feedbackDiv.className = `form-feedback ${type}`;
            feedbackDiv.classList.remove('hidden');
        }
        
        // Simple Phone Mask Setup
        const phoneInput = document.getElementById('telefone');
        phoneInput.addEventListener('input', function(e) {
            let x = e.target.value.replace(/\D/g, '').match(/(\d{0,2})(\d{0,5})(\d{0,4})/);
            e.target.value = !x[2] ? x[1] : '(' + x[1] + ') ' + x[2] + (x[3] ? '-' + x[3] : '');
        });
    }
});
