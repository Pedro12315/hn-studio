document.addEventListener('DOMContentLoaded', () => {
    // Atualiza o ano automaticamente
    const footer = document.querySelector('.footer p');

    if (footer) {
        footer.textContent =
            `© ${new Date().getFullYear()} HN Studio. Todos os direitos reservados.`;
    }

    // Destaque da navegação conforme a seção visível
    const sections = document.querySelectorAll('main section[id]');
    const links = document.querySelectorAll('.nav a');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    links.forEach(link => {
                        const active =
                            link.getAttribute('href') === `#${entry.target.id}`;

                        link.classList.toggle('active', active);
                    });
                }
            });
        }, { rootMargin: '-30% 0px -60% 0px' });

        sections.forEach(section => observer.observe(section));
    }

    // Animação suave de entrada
    const animatedElements = document.querySelectorAll(
        '.service-card, .project-card, .process-item, .pricing-card'
    );

    if (
        'IntersectionObserver' in window &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
        const animationObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        animatedElements.forEach(element => {
            element.classList.add('reveal');
            animationObserver.observe(element);
        });
    }
});
