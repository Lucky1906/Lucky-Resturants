document.addEventListener('DOMContentLoaded', () => {
    
    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');
    
    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            // Simple toggle for now, could be expanded to a full overlay
            nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
            nav.style.flexDirection = 'column';
            nav.style.position = 'absolute';
            nav.style.top = '100%';
            nav.style.left = '0';
            nav.style.width = '100%';
            nav.style.backgroundColor = 'white';
            nav.style.padding = '1rem';
            nav.style.borderBottom = '1px solid #eee';
        });
    }

    // Header Scroll Effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.05)';
        } else {
            header.style.boxShadow = 'none';
        }
    });

    // Menu Filters (Visual only for now)
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add to clicked
            btn.classList.add('active');
            
            // In a real app, this would filter the .menu-grid items
            console.log(`Filtering by: ${btn.textContent}`);
        });
    });

    // Add to Cart buttons (Visual feedback)
    const addBtns = document.querySelectorAll('.btn-add');
    addBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const btnEl = e.currentTarget;
            btnEl.innerHTML = '<span class="material-symbols-outlined">check</span>';
            btnEl.style.backgroundColor = 'white';
            btnEl.style.color = 'black';
            
            setTimeout(() => {
                btnEl.innerHTML = '<span class="material-symbols-outlined">add</span>';
                btnEl.style.backgroundColor = 'transparent';
                btnEl.style.color = 'white';
            }, 2000);
        });
    });
});
