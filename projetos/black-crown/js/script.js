document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('nav');

    // Menu para celulares
    menuToggle.addEventListener('click', () => {
        const aberto = nav.classList.toggle('open');

        menuToggle.setAttribute('aria-expanded', String(aberto));
        menuToggle.textContent = aberto ? '✕' : '☰';
    });

    // Fecha o menu depois de selecionar uma seção
    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.textContent = '☰';
        });
    });

    // Configuração do WhatsApp
    const whatsappButton = document.getElementById('whatsapp-button');

    // Substitua pelo número de demonstração autorizado.
    // Formato: código do país + DDD + número, somente dígitos.
    const numeroWhatsApp = '';

    whatsappButton.addEventListener('click', event => {
        event.preventDefault();

        if (!/^\d{12,13}$/.test(numeroWhatsApp)) {
            alert('O WhatsApp desta demonstração ainda não foi configurado.');
            return;
        }

        const mensagem = encodeURIComponent(
            'Olá! Gostaria de consultar os horários disponíveis para agendamento.'
        );

        window.open(
            `https://wa.me/${numeroWhatsApp}?text=${mensagem}`,
            '_blank',
            'noopener,noreferrer'
        );
    });

    // Animação suave ao aparecer na tela
    const elementos = document.querySelectorAll(
        '.service-card, .gallery-item, .about-text'
    );

    if ('IntersectionObserver' in window) {
        const observador = new IntersectionObserver((entradas, observer) => {
            entradas.forEach(entrada => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add('visible');
                    observer.unobserve(entrada.target);
                }
            });
        }, { threshold: 0.15 });

        elementos.forEach(elemento => observador.observe(elemento));
    }
});
