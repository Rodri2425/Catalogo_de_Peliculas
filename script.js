document.addEventListener("DOMContentLoaded", function() {
    
    // 1. GENERAR BARRA DE FOQUITOS NAVIDEÑOS
    const lightsList = document.getElementById('lights-list');

    function generarFoquitos() {
        if (!lightsList) return;
        lightsList.innerHTML = '';
        // Calcula cuántos foquitos caben en el ancho actual de la pantalla
        const cantidadFoquitos = Math.ceil(window.innerWidth / 55) + 2;

        for (let i = 0; i < cantidadFoquitos; i++) {
            const li = document.createElement('li');
            const dur = (Math.random() * 2 + 1.4).toFixed(1) + 's';
            const delay = (Math.random() * 2).toFixed(2) + 's';
            
            li.style.setProperty('--blink-dur', dur);
            li.style.setProperty('--blink-delay', delay);
            lightsList.appendChild(li);
        }
    }

    generarFoquitos();
    window.addEventListener('resize', generarFoquitos);

    // 2. GENERAR ESTRELLAS COLGANTES EN EL HEADER
    const starsContainer = document.getElementById('stars-container');
    const cantidadEstrellas = 18;

    if (starsContainer) {
        for (let i = 0; i < cantidadEstrellas; i++) {
            const wrapper = document.createElement('div');
            wrapper.classList.add('star-wrapper');

            const cuerda = document.createElement('div');
            cuerda.classList.add('cuerda');
            const alturaCuerda = Math.floor(Math.random() * 90) + 40;
            cuerda.style.height = alturaCuerda + 'px';

            const estrella = document.createElement('div');
            estrella.classList.add('estrella');
            estrella.innerHTML = '★';

            wrapper.style.left = Math.floor(Math.random() * 96) + 2 + '%';
            
            const randomDelay = Math.random() * 2;
            wrapper.style.animationDelay = `${randomDelay}s, ${randomDelay + 1.5}s`;

            wrapper.appendChild(cuerda);
            wrapper.appendChild(estrella);
            starsContainer.appendChild(wrapper);
        }
    }

    // 3. GENERAR NIEVE CAYENDO EN TODA LA PANTALLA
    const snowContainer = document.getElementById('snow-container');
    const cantidadCopos = 45;

    if (snowContainer) {
        for (let i = 0; i < cantidadCopos; i++) {
            const flake = document.createElement('div');
            flake.classList.add('snowflake');

            const size = Math.random() * 4 + 3;
            flake.style.width = size + 'px';
            flake.style.height = size + 'px';
            flake.style.left = Math.random() * 100 + 'vw';

            const duration = Math.random() * 6 + 6;
            const delay = Math.random() * 8;
            flake.style.animationDuration = duration + 's';
            flake.style.animationDelay = delay + 's';
            flake.style.opacity = Math.random() * 0.6 + 0.3;

            snowContainer.appendChild(flake);
        }
    }

    // 4. BUSCADOR INTERACTIVO EN TIEMPO REAL
    const buscador = document.getElementById('buscador');
    const movieCards = document.querySelectorAll('.movie-card');

    if (buscador) {
        buscador.addEventListener('input', function(e) {
            const texto = e.target.value.toLowerCase().trim();

            movieCards.forEach(card => {
                const titulo = card.querySelector('h2').innerText.toLowerCase();
                const descripcion = card.querySelector('.description').innerText.toLowerCase();

                if (titulo.includes(texto) || descripcion.includes(texto)) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
});