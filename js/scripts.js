/*!
* Start Bootstrap - Stylish Portfolio v6.0.6 (https://startbootstrap.com/theme/stylish-portfolio)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-stylish-portfolio/blob/master/LICENSE)
*/
window.addEventListener('DOMContentLoaded', event => {

    const sidebarWrapper = document.getElementById('sidebar-wrapper');
    let scrollToTopVisible = false;
    // Closes the sidebar menu
    const menuToggle = document.body.querySelector('.menu-toggle');
    menuToggle.addEventListener('click', event => {
        event.preventDefault();
        sidebarWrapper.classList.toggle('active');
        _toggleMenuIcon();
        menuToggle.classList.toggle('active');
    })

    // Closes responsive menu when a scroll trigger link is clicked
    var scrollTriggerList = [].slice.call(document.querySelectorAll('#sidebar-wrapper .js-scroll-trigger'));
    scrollTriggerList.map(scrollTrigger => {
        scrollTrigger.addEventListener('click', () => {
            sidebarWrapper.classList.remove('active');
            menuToggle.classList.remove('active');
            _toggleMenuIcon();
        })
    });

    function _toggleMenuIcon() {
        const menuToggleBars = document.body.querySelector('.menu-toggle > .fa-bars');
        const menuToggleTimes = document.body.querySelector('.menu-toggle > .fa-xmark');
        if (menuToggleBars) {
            menuToggleBars.classList.remove('fa-bars');
            menuToggleBars.classList.add('fa-xmark');
        }
        if (menuToggleTimes) {
            menuToggleTimes.classList.remove('fa-xmark');
            menuToggleTimes.classList.add('fa-bars');
        }
    }

    // Scroll to top button appear
    document.addEventListener('scroll', () => {
        const scrollToTop = document.body.querySelector('.scroll-to-top');
        if (document.documentElement.scrollTop > 100) {
            if (!scrollToTopVisible) {
                fadeIn(scrollToTop);
                scrollToTopVisible = true;
            }
        } else {
            if (scrollToTopVisible) {
                fadeOut(scrollToTop);
                scrollToTopVisible = false;
            }
        }
    })
})

function fadeOut(el) {
    el.style.opacity = 1;
    (function fade() {
        if ((el.style.opacity -= .1) < 0) {
            el.style.display = "none";
        } else {
            requestAnimationFrame(fade);
        }
    })();
};

function fadeIn(el, display) {
    el.style.opacity = 0;
    el.style.display = display || "block";
    (function fade() {
        var val = parseFloat(el.style.opacity);
        if (!((val += .1) > 1)) {
            el.style.opacity = val;
            requestAnimationFrame(fade);
        }
    })();
};

//FAC
document.addEventListener('DOMContentLoaded', function() {
    // Seleciona todos os botões de pergunta (FAQ)
    var perguntas = document.querySelectorAll('.faq-pergunta');

    // Itera sobre cada botão de pergunta
    perguntas.forEach(function(pergunta) {
        // Adiciona um 'ouvinte' de evento de clique a cada botão
        pergunta.addEventListener('click', function() {
            
            // Alterna a classe 'ativo' no botão clicado para mudar o estilo (se precisar)
            this.classList.toggle('ativo');

            // Seleciona o elemento de resposta (que é o próximo irmão do botão)
            var resposta = this.nextElementSibling;
            
            // Verifica se a resposta está aberta
            if (resposta.style.maxHeight) {
                // Se estiver aberta, fecha (define max-height como 0)
                resposta.style.maxHeight = null;
            } else {
                // Se estiver fechada, abre (define max-height como o tamanho real do conteúdo)
                resposta.style.maxHeight = resposta.scrollHeight + "px";
            }
        });
    });
});

// A função que é chamada quando a API do Google Maps é carregada (devido ao callback=initMap)
function initMap() {
    // Posição central inicial para o mapa (Exemplo: Rio de Janeiro)
    const centro = { lat: -22.9068, lng: -43.1729 };

    // Cria o objeto Mapa
    const map = new google.maps.Map(document.getElementById('map'), {
        zoom: 12, // Nível de zoom inicial
        center: centro, // Centro inicial
        // As opções default (zoom, arrastar, satélite/mapa) já o tornam interativo.
        // Você pode adicionar mais interatividade aqui, como marcadores:
    });

    // Adiciona um Marcador (Exemplo: Cristo Redentor)
    new google.maps.Marker({
        position: { lat: -22.9519, lng: -43.2105 },
        map: map,
        title: 'Cristo Redentor'
    });

    // Para adicionar mais interatividade (cliques, desenhos, rotas), você 
    // usaria mais funções e ouvintes de eventos da API.
    
    // Exemplo de um Listener de evento simples:
    map.addListener("click", (mapsMouseEvent) => {
        const coords = mapsMouseEvent.latLng.toJSON();
        console.log("Latitude: " + coords.lat + ", Longitude: " + coords.lng);
        // Você pode adicionar um marcador onde o usuário clicou, por exemplo.
        // Alert: alert("Clique em: " + JSON.stringify(coords));
    });
}