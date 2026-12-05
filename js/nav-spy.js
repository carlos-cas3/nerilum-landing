/* Marca en la barra la sección que se está viendo (opcional). */
(() => {
    if (!('IntersectionObserver' in window)) return;
    const links = [...document.querySelectorAll('nav .links a[href^="#"]')];
    const map = new Map(
        links
            .map((a) => [document.querySelector(a.getAttribute('href')), a])
            .filter(([section]) => section)
    );
    const io = new IntersectionObserver(
        (entries) => {
            entries.forEach((e) => {
                if (!e.isIntersecting) return;
                links.forEach((l) => l.removeAttribute('aria-current'));
                map.get(e.target).setAttribute('aria-current', 'true');
            });
        },
        { rootMargin: '-45% 0px -50% 0px' }
    );
    map.forEach((_, section) => io.observe(section));
})();
