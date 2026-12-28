document.addEventListener('DOMContentLoaded', () => {
    // Atualiza o ano do rodapé
    const footer = document.querySelector('footer p');

    if (footer) {
        footer.textContent = `© ${new Date().getFullYear()} HN Studio. Todos os direitos reservados.`;
    }

    // Animação de entrada dos elementos
    const elementos = document.querySelectorAll(
        '.hero-content, .service-card, .projects, .contact'
    );

    elementos.forEach((elemento, index) => {
        elemento.style.opacity = '0';
        elemento.style.transform = 'translateY(20px)';
        elemento.style.transition = 'opacity .7s ease, transform .7s ease';

        setTimeout(() => {
            elemento.style.opacity = '1';
            elemento.style.transform = 'translateY(0)';
        }, 150 + index * 120);
    });

    // Destaque dos links da navegação
    const links = document.querySelectorAll('.nav a');

    links.forEach(link => {
        link.addEventListener('click', () => {
            links.forEach(item => item.classList.remove('active'));
            link.classList.add('active');
        });
    });
});
