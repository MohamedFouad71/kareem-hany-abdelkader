// Add scroll reveal animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.card, .skill-box').forEach(el => {
    el.style.animationPlayState = 'paused';
    observer.observe(el);
});
