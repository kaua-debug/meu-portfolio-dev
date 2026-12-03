
document.addEventListener('DOMContentLoaded', () => {

    // 1. MENU MOBILE
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {

        menuToggle.addEventListener('click', () => {
            const aberto = navLinks.classList.toggle('active');

            menuToggle.setAttribute('aria-expanded', aberto);
            menuToggle.setAttribute(
                'aria-label',
                aberto ? 'Fechar menu' : 'Abrir menu'
            );

            menuToggle.innerHTML = aberto
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';
        });

        // Fecha o menu após clicar em um link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.setAttribute('aria-label', 'Abrir menu');
                menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
            });
        });

        // Fecha o menu com a tecla Escape
        document.addEventListener('keydown', evento => {
            if (evento.key === 'Escape') {
                navLinks.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.setAttribute('aria-label', 'Abrir menu');
                menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
            }
        });
    }

    // 2. ANIMAÇÕES AO ROLAR A PÁGINA
    const elementos = document.querySelectorAll('.reveal');

    const movimentoReduzido = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    if (
        movimentoReduzido ||
        !('IntersectionObserver' in window)
    ) {
        elementos.forEach(elemento => {
            elemento.classList.add('visible');
        });

    } else {

        const observador = new IntersectionObserver(
            (entradas, observador) => {

                entradas.forEach(entrada => {

                    if (entrada.isIntersecting) {
                        entrada.target.classList.add('visible');
                        observador.unobserve(entrada.target);
                    }

                });

            },
            {
                threshold: 0.1
            }
        );

        elementos.forEach(elemento => {
            observador.observe(elemento);
        });
    }

    // 3. ANO AUTOMÁTICO NO RODAPÉ
    const ano = document.querySelector('#ano');

    if (ano) {
        ano.textContent = new Date().getFullYear();
    }

    console.log('Portfólio carregado com sucesso!');
});
