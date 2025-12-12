document.addEventListener('DOMContentLoaded', () => {
    
    // ---------------------------------------------
    // 1. LÓGICA DE INTRODUCCIÓN (Insert Coin)
    // ---------------------------------------------
    const coinSlot = document.getElementById('coinSlot');
    const coin = document.getElementById('coin');

    if (coinSlot && coin) {
        coinSlot.addEventListener('click', () => {
            // Animación de la moneda cayendo
            coin.style.opacity = '1';
            coin.style.animation = 'dropCoin 1s forwards'; // Asume que creamos esta animacion o la manejamos con JS

            // Manualmente con JS para control preciso
            coin.animate([
                { top: '-100px', transform: 'rotateY(0deg)' },
                { top: '150px', transform: 'rotateY(720deg)' }
            ], {
                duration: 800,
                easing: 'ease-in'
            }).onfinish = () => {
                // Sonido visual (pantalla blanca)
                document.body.style.backgroundColor = '#fff';
                document.querySelector('.intro-container').style.opacity = '0';
                
                setTimeout(() => {
                    window.location.href = 'historia.html';
                }, 500);
            };
        });
    }

    // ---------------------------------------------
    // 2. SIDEBAR TOGGLE
    // ---------------------------------------------
    const sidebar = document.getElementById('sidebar');
    const toggleBtn = document.getElementById('sidebarToggle');
    
    // Verificar si estamos en una página con sidebar
    if (sidebar && toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
            
            // Cambiar icono
            const icon = toggleBtn.querySelector('i');
            if (sidebar.classList.contains('collapsed')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-chevron-right');
            } else {
                icon.classList.remove('fa-chevron-right');
                icon.classList.add('fa-bars');
            }
        });
    }

    // ---------------------------------------------
    // 3. SCROLL REVEAL (Aparición suave)
    // ---------------------------------------------
    const observerOptions = {
        threshold: 0.2 // Se activa cuando el 20% del elemento es visible
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const scrollElements = document.querySelectorAll('.scroll-reveal');
    scrollElements.forEach(el => observer.observe(el));
});