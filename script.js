document.addEventListener('DOMContentLoaded', () => {

    // --- 0. FONDO ESPACIAL ANIMADO (CANVAS) ---
    const canvas = document.getElementById('space-canvas');
    const ctx = canvas.getContext('2d');

    let width, height;
    let stars = [];
    // Aumentamos la cantidad de estrellas para mayor densidad y visibilidad
    const numStars = 350; 
    // Aumentamos la velocidad para un mejor efecto de viaje
    const speed = 0.8; 

    function resizeCanvas() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    }

    class Star {
        constructor() {
            this.x = Math.random() * width - width / 2;
            this.y = Math.random() * height - height / 2;
            this.z = Math.random() * width; 
            // Color: 90% blanco/gris (ligeramente más claro) y 10% rojo para el tema
            this.color = Math.random() > 0.85 ? 'rgba(255, 150, 150, 0.9)' : 'rgba(255, 255, 255, 0.8)'; 
        }

        update() {
            this.z -= speed;
            if (this.z <= 0) {
                this.z = width;
                this.x = Math.random() * width - width / 2;
                this.y = Math.random() * height - height / 2;
            }
        }

        draw() {
            let x = (this.x / this.z) * width + width / 2;
            let y = (this.y / this.z) * height + height / 2;
            // Aumentamos el tamaño máximo (2.5) para que se noten más
            let radius = Math.abs((1 - this.z / width) * 2.5); 

            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
        }
    }

    function initStars() {
        stars = [];
        for (let i = 0; i < numStars; i++) {
            stars.push(new Star());
        }
    }

    function animate() {
        // Reducimos la opacidad del rastro (0.1) para que el movimiento sea más fluido
        ctx.fillStyle = 'rgba(5, 0, 0, 0.1)'; 
        ctx.fillRect(0, 0, width, height);
        
        stars.forEach(star => {
            star.update();
            star.draw();
        });
        requestAnimationFrame(animate);
    }

    window.addEventListener('resize', () => {
        resizeCanvas();
        initStars();
    });

    resizeCanvas();
    initStars();
    animate();


    // --- 1. TRANSICIÓN DE PÁGINA (ANIMACIÓN NUEVA) ---

    // 1.1. Inyectar la capa de transición al inicio del body (si no existe)
    let transitionElement = document.querySelector('.page-transition');
    if (!transitionElement) {
        transitionElement = document.createElement('div');
        transitionElement.classList.add('page-transition');
        document.body.insertBefore(transitionElement, document.body.firstChild);
    }

    // 1.2. Fade-in al cargar la página (para disimular la carga inicial)
    // Se quita la clase is-active al cargar (si la añadimos antes)
    setTimeout(() => {
        transitionElement.classList.remove('is-active');
    }, 100); 


    // 1.3. Capturar clics en todos los enlaces de navegación
    const navLinks = document.querySelectorAll('a[href^="./"], a[href$=".html"]');

    navLinks.forEach(link => {
        // Ignorar enlaces externos o anclas internas (#)
        if (link.hostname === window.location.hostname || link.hostname === "") {
            
            link.addEventListener('click', function(e) {
                // Si es un enlace a la misma página o una ancla, no hacer fade
                if (this.getAttribute('href') === window.location.pathname.substring(window.location.pathname.lastIndexOf('/') + 1) || this.getAttribute('href').startsWith('#')) {
                    return; 
                }

                // Prevenir la navegación inmediata
                e.preventDefault(); 
                
                const targetUrl = this.href;

                // Aplicar la clase para el Fade-out
                transitionElement.classList.add('is-active');

                // Esperar a que la transición CSS termine (0.5s, sincronizado con styles.css)
                setTimeout(() => {
                    // Redirigir al destino
                    window.location.href = targetUrl;
                }, 500); 
            });
        }
    });

    // --- 2. Menú Hamburguesa ---
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active'); // Añadido para la animación X
            navMenu.classList.toggle('active');
        });

        // Cerrar menú al hacer clic en un enlace (en móvil)
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                // Usamos 900px, el mismo punto de quiebre que en styles.css
                if (window.innerWidth <= 900) { 
                    navMenu.classList.remove('active');
                    mobileMenuBtn.classList.remove('active'); // Cerrar animación X
                }
            });
        });
    }

});