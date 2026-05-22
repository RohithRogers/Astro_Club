// Starfield Engine
const canvas = document.getElementById('star-canvas');
const ctx = canvas.getContext('2d');

let width, height, stars = [];
const starCount = 400;

function initCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    stars = [];
    for (let i = 0; i < starCount; i++) {
        stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 1.5,
            speed: Math.random() * 0.05,
            opacity: Math.random()
        });
    }
}

function animate() {
    ctx.clearRect(0, 0, width, height);
    
    // Draw stars
    stars.forEach(star => {
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();

        // Move stars slightly
        star.y -= star.speed;
        if (star.y < 0) star.y = height;
        
        // Twinkle effect
        star.opacity += (Math.random() - 0.5) * 0.05;
        if (star.opacity < 0.1) star.opacity = 0.1;
        if (star.opacity > 1) star.opacity = 1;
    });

    requestAnimationFrame(animate);
}

// Mouse interaction for parallax
let mouseX = 0, mouseY = 0;
window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX - width / 2) / 100;
    mouseY = (e.clientY - height / 2) / 100;
    
    canvas.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
});

// Scroll Reveal
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            
            // Stagger child elements if any
            const children = entry.target.querySelectorAll('.reveal-child');
            children.forEach((child, index) => {
                setTimeout(() => {
                    child.classList.add('active');
                }, index * 100);
            });
        } else {
            // Remove active class when leaving viewport for continuous effect
            entry.target.classList.remove('active');
            
            const children = entry.target.querySelectorAll('.reveal-child');
            children.forEach(child => child.classList.remove('active'));
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => {
    // Determine entrance type
    if (!el.classList.contains('reveal-up') && 
        !el.classList.contains('reveal-left') && 
        !el.classList.contains('reveal-right') && 
        !el.classList.contains('reveal-scale')) {
        el.classList.add('reveal-up');
    }
    revealObserver.observe(el);
});

// Navbar change on scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Initialize
initCanvas();
animate();

window.addEventListener('resize', initCanvas);
