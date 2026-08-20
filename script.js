// ============================================
// 1. جسيمات الخلفية - ذهبي وأبيض فقط
// ============================================
(function() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    const PARTICLE_COUNT = 60;

    function resizeCanvas() {
        width = canvas.width = canvas.parentElement.offsetWidth;
        height = canvas.height = canvas.parentElement.offsetHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2.5 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.2;
            this.speedY = (Math.random() - 0.5) * 0.2;
            // ألوان: ذهبي وأبيض فقط (بدون أزرق)
            const colors = [
                'rgba(201, 168, 76, ',
                'rgba(255, 255, 255, '
            ];
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.opacity = Math.random() * 0.3 + 0.1;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x < 0 || this.x > width) this.speedX *= -1;
            if (this.y < 0 || this.y > height) this.speedY *= -1;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color + this.opacity + ')';
            ctx.fill();
        }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(new Particle());
    }

    function animateParticles() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animateParticles);
    }
    animateParticles();
})();

// ============================================
// 2. ظهور الآيات
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const ayahs = document.querySelectorAll('.ayah');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, { threshold: 0.3 });
    ayahs.forEach(ayah => observer.observe(ayah));
});

// ============================================
// 3. بطاقات المهارات
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const skillCards = document.querySelectorAll('.skill-card');
    const skillFills = document.querySelectorAll('.skill-fill');
    let animated = false;

    function animateSkills() {
        if (animated) return;
        skillCards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('show');
            }, index * 150);
        });
        setTimeout(() => {
            skillFills.forEach(fill => {
                fill.style.width = fill.getAttribute('data-width') + '%';
            });
        }, 500);
        animated = true;
    }

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animateSkills();
            }
        });
    }, { threshold: 0.2 });
    
    if (skillCards.length > 0) {
        skillObserver.observe(skillCards[0].closest('section'));
    }
});

// ============================================
// 4. تأثير الكتابة
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const heroTitle = document.querySelector('#hero h1');
    if (!heroTitle) return;
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    let index = 0;
    function typeWriter() {
        if (index < text.length) {
            heroTitle.textContent += text.charAt(index);
            index++;
            setTimeout(typeWriter, 70);
        }
    }
    setTimeout(typeWriter, 400);
});

// ============================================
// 5. تمرير سلس
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});

console.log('✅ موقع يمان مارديني - جاهز بالكامل!');