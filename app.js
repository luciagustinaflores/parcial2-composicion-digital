document.addEventListener('DOMContentLoaded', () => {

    // NAVBAR: Cierre automático en mobile
    const navLinks = document.querySelectorAll('.nav-link');
    const menuCollapse = document.getElementById('menuNavegacion');

    if (menuCollapse) {
        const bsCollapse = new bootstrap.Collapse(menuCollapse, { toggle: false });
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (menuCollapse.classList.contains('show')) {
                    bsCollapse.hide();
                }
            });
        });
    }

    // TOUR: Calendario dinámico (30 días de Junio)
    const calendarGrid = document.getElementById("tour-calendar");
    const templateNode = document.getElementById("smiley-template");

    const shows = {
        6: "SAN FRANCISCO", 10: "SAN DIEGO", 11: "LOS ANGELES",
        13: "LAS VEGAS", 14: "PHOENIX", 19: "COLORADO",
        21: "FORT WORTH", 22: "AUSTIN", 25: "MINNEAPOLIS",
        26: "MILWAUKEE", 27: "ST. LOUIS", 29: "NASHVILLE"
    };

    if (calendarGrid && templateNode) {
        const templateContent = templateNode.innerHTML;
        for (let day = 1; day <= 30; day++) {
            const dayElement = document.createElement("div");
            dayElement.classList.add("calendar-day");

            if (shows[day]) {
                dayElement.classList.add("show-date");
                dayElement.innerHTML = `
                    <span class="day-number">${String(day).padStart(2, '0')}</span>
                    <div class="smiley-wrapper">${templateContent}</div>
                    <span class="city-name text-center w-100">${shows[day]}</span>
                `;
            } else {
                dayElement.innerHTML = `<span class="day-number">${String(day).padStart(2, '0')}</span>`;
            }
            calendarGrid.appendChild(dayElement);
        }
    }

    // CARRUSELES (Bootstrap)
    // Discos: avanzan solos cada 3.5s + flechas (interval va en el HTML).
    const albumCarousel = document.getElementById('albumCarousel');
    if (albumCarousel) {
        new bootstrap.Carousel(albumCarousel, { ride: 'carousel', touch: true });
    }

    // Merch (mobile): solo con flechas / swipe, no avanza solo.
    const merchCarousel = document.getElementById('merchCarouselMobile');
    if (merchCarousel) {
        new bootstrap.Carousel(merchCarousel, { interval: false, touch: true });
    }

    // Videos: solo con flechas / indicadores.
    const videoCarousel = document.getElementById('videoCarousel');
    if (videoCarousel) {
        new bootstrap.Carousel(videoCarousel, { interval: false, touch: true });
    }

    // BOTÓN VOLVER ARRIBA
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        // Aparece después de scrollear un poco
        window.addEventListener('scroll', () => {
            backToTop.classList.toggle('show', window.scrollY > 300);
        });
        // Vuelve al inicio suavemente
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

});
