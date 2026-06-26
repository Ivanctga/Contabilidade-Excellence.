/**
 * Excellence Contabilidade - Blog Interactivity Script
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. SWIPER INITIALIZATION & MANAGEMENT
    // ==========================================================================
    let blogSwiper;
    
    function initSwiper() {
        blogSwiper = new Swiper('.blog-swiper', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: false, // Turned off loop so filtering works better
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            breakpoints: {
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 }
            }
        });
    }

    initSwiper();

    // ==========================================================================
    // 2. SEARCH & CATEGORY FILTERING
    // ==========================================================================
    const searchInput = document.getElementById('blogSearch');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const swiperWrapper = document.querySelector('.swiper-wrapper');
    const allSlides = Array.from(document.querySelectorAll('.blog-card.swiper-slide')); // Store original slides
    let currentCategory = 'Todos';
    let currentSearchTerm = '';

    // Load saved filters from LocalStorage (Extra Feature)
    const savedCategory = localStorage.getItem('blogCategory');
    if (savedCategory) {
        currentCategory = savedCategory;
        updateActiveFilterBtn(currentCategory);
    }

    function filterPosts() {
        // Destroy current swiper instance to cleanly rebuild wrapper
        if (blogSwiper) blogSwiper.destroy(false, true);
        
        swiperWrapper.innerHTML = ''; // Clear wrapper
        
        let visibleCount = 0;

        allSlides.forEach(slide => {
            const title = slide.querySelector('.blog-title').textContent.toLowerCase();
            const excerpt = slide.querySelector('.blog-excerpt').textContent.toLowerCase();
            const category = slide.querySelector('.blog-category').textContent.trim();
            
            const matchesSearch = title.includes(currentSearchTerm) || excerpt.includes(currentSearchTerm);
            const matchesCategory = currentCategory === 'Todos' || category === currentCategory;

            if (matchesSearch && matchesCategory) {
                // We must clone the slide so event listeners (like Read More) can be reattached or we can just append the element. 
                // Appending the existing element is better to preserve state.
                swiperWrapper.appendChild(slide);
                visibleCount++;
            }
        });

        // Show "No results" if nothing matches
        const existingNoResults = document.querySelector('.no-results');
        if (existingNoResults) existingNoResults.remove();

        if (visibleCount === 0) {
            const noResultsMsg = document.createElement('div');
            noResultsMsg.className = 'no-results';
            noResultsMsg.innerHTML = '<i class="fa-solid fa-magnifying-glass" style="font-size: 2rem; margin-bottom: 1rem; color: var(--clr-border)"></i><br>Nenhum artigo encontrado com estes critérios.';
            swiperWrapper.parentElement.appendChild(noResultsMsg);
        }

        // Re-init swiper with new slides
        initSwiper();
    }

    function updateActiveFilterBtn(category) {
        filterBtns.forEach(btn => {
            if (btn.getAttribute('data-filter') === category) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    // Category Button Click Event
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const selectedCategory = e.target.getAttribute('data-filter');
            currentCategory = selectedCategory;
            localStorage.setItem('blogCategory', selectedCategory); // Save to LocalStorage
            
            updateActiveFilterBtn(selectedCategory);
            filterPosts();
        });
    });

    // Search Input Event (Real-time filtering)
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearchTerm = e.target.value.toLowerCase().trim();
            filterPosts();
        });
    }

    // Initial Filter Call (in case LocalStorage had a saved category)
    if (savedCategory && savedCategory !== 'Todos') {
        filterPosts();
    }

    // ==========================================================================
    // 3. READ MORE / READ LESS (EXPAND ARTICLE)
    // ==========================================================================
    // Generate dummy full content for the simulation
    const dummyContent = `
        <p>A contabilidade moderna exige mais do que apenas o cumprimento de obrigações fiscais. Para garantir a sustentabilidade e o crescimento do seu negócio, é vital tomar decisões baseadas em dados concretos.</p>
        <p>Neste cenário, contar com a assessoria de um especialista faz toda a diferença. Além de reduzir custos operacionais, você minimiza riscos de passivos trabalhistas e tributários.</p>
        <p><strong>Dica de ouro:</strong> Mantenha todos os seus documentos organizados mensalmente e utilize sistemas em nuvem para facilitar a integração com o seu contador.</p>
    `;

    // We use Event Delegation on the wrapper so cloned/filtered slides still work
    swiperWrapper.addEventListener('click', (e) => {
        const readMoreBtn = e.target.closest('.read-more');
        if (!readMoreBtn) return;

        e.preventDefault();
        
        const card = readMoreBtn.closest('.blog-card');
        let fullTextDiv = card.querySelector('.blog-full-text');
        
        // If it doesn't exist, create it dynamically
        if (!fullTextDiv) {
            fullTextDiv = document.createElement('div');
            fullTextDiv.className = 'blog-full-text';
            fullTextDiv.innerHTML = dummyContent;
            
            const cardContent = card.querySelector('.blog-card-content');
            cardContent.insertBefore(fullTextDiv, readMoreBtn);
        }

        // Toggle state
        const isExpanded = card.classList.contains('expanded');
        
        if (isExpanded) {
            card.classList.remove('expanded');
            readMoreBtn.innerHTML = 'Ler Artigo <i class="fa-solid fa-arrow-right"></i>';
        } else {
            card.classList.add('expanded');
            readMoreBtn.innerHTML = 'Mostrar menos <i class="fa-solid fa-arrow-up"></i>';
        }
        
        // Update swiper so it recalculates height if needed
        if (blogSwiper) blogSwiper.update();
    });

    // ==========================================================================
    // 4. SCROLL REVEAL ANIMATION
    // ==========================================================================
    function reveal() {
        const reveals = document.querySelectorAll('.reveal');
        
        for (let i = 0; i < reveals.length; i++) {
            const windowHeight = window.innerHeight;
            const elementTop = reveals[i].getBoundingClientRect().top;
            const elementVisible = 100; // Trigger point
            
            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add('active');
            }
        }
    }

    window.addEventListener('scroll', reveal);
    reveal(); // Trigger on load

    // ==========================================================================
    // 5. NEWSLETTER SIMULATION
    // ==========================================================================
    const newsletterForm = document.getElementById('newsletterForm');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = document.getElementById('newsEmail').value;
            const submitBtn = document.getElementById('newsSubmitBtn');
            const feedbackDiv = document.getElementById('newsFeedback');
            
            // Loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processando...';
            
            // Simulação de requisição
            setTimeout(() => {
                feedbackDiv.innerHTML = `<i class="fa-solid fa-circle-check"></i> E-mail <strong>${emailInput}</strong> cadastrado com sucesso!`;
                feedbackDiv.className = 'form-feedback success';
                feedbackDiv.classList.remove('hidden');
                
                newsletterForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = 'Inscrever-se';
                
                // Esconder mensagem após 5 segundos
                setTimeout(() => {
                    feedbackDiv.classList.add('hidden');
                }, 5000);
            }, 1500);
        });
    }
});
