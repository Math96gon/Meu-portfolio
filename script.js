// Filtro do Portfólio
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        portfolioItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// Menu Responsivo Hamburger simples
const hamburger = document.getElementById('hamburger');
const desktopMenu = document.querySelector('.desktop-menu');

hamburger.addEventListener('click', () => {
    if (desktopMenu.style.display === 'flex') {
        desktopMenu.style.display = 'none';
    } else {
        desktopMenu.style.display = 'flex';
        desktopMenu.style.flexDirection = 'column';
        desktopMenu.style.position = 'absolute';
        desktopMenu.style.top = '70px';
        desktopMenu.style.left = '0';
        desktopMenu.style.width = '100%';
        desktopMenu.style.backgroundColor = 'var(--bg-dark)';
        desktopMenu.style.padding = '20px';
        desktopMenu.style.zIndex = '1000';
    }
});