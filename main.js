document.addEventListener('DOMContentLoaded', function () {
    const hero = document.getElementById('hero');

    const images = [
      'uploads/Tu-San-Agustin-Home_02.webp',
      'uploads/photo_2025-08-12_15-59-27.webp',
    'uploads/photo_2025-08-12_15-59-30.webp',
    'uploads/photo_2025-08-12_15-59-28.webp',
    'uploads/photo_2025-08-12_15-59-22.webp',
    'uploads/photo_2025-08-12_15-59-23.webp',
    'uploads/photo_2025-08-12_15-59-31.webp',
   
    'uploads/photo_2025-08-12_15-59-32.webp',
    
    
    ];

    const splide = new Splide('.hero-splide', {
      type: 'loop',
      perPage: 1,
      arrows: true,
      pagination: false,
      autoplay: true,
    });

    splide.on('move', (newIndex) => {
      hero.style.backgroundImage = `url('${images[newIndex]}')`;
    });

    hero.style.backgroundImage = `url('${images[0]}')`;

    splide.mount();
  });




        document.addEventListener( 'DOMContentLoaded', function () {
            new Splide( '.splide', {
              type   : 'loop',
              perPage: 1,
              arrows : true,
              pagination: false,
              autoplay: true,
            } ).mount();
          } );
          document.addEventListener('DOMContentLoaded', function () {
            new Splide('.servicios-destacados-section.splide', {
              type: 'loop',
              perPage: 1,
              arrows: true,
              pagination: false,
              autoplay: true,
            }).mount();
          });
document.addEventListener( 'DOMContentLoaded', function () {
      new Splide( '#my-splide-carousel', {
        type   : 'loop',
        perPage: 3,
        gap    : '24px',
        arrows : true,
        pagination: true,
        breakpoints: {
          900: { perPage: 2 },
          600: { perPage: 1 }
        }
      } ).mount();
    } );




 {
  const artistasCarousel = document.querySelector('.artistas-carousel');
  if (artistasCarousel && typeof Flickity !== 'undefined') {
    const flkty = Flickity.data(artistasCarousel);
    if (flkty) {
      flkty.options.prevNextButtons = true;
      flkty.reloadCells();
    }
  }

  }



  function toggleLanguage() {
    const bandera = document.getElementById('bandera');
    const langText = document.querySelector('.lang-text');
        const langText2 = document.querySelector('.lang-text2');

  const bandera2 = document.getElementById('bandera2');
    if (langText.textContent === 'ES') {
      langText.textContent = 'EN';
            langText2.textContent = 'EN';

      bandera.src = 'uploads/estados-unidos-de-america.webp'; // Cambia a la bandera de USA o la que uses para inglés
     
           bandera2.src = 'uploads/estados-unidos-de-america.webp'; // Cambia a la bandera de USA o la que uses para inglés

      bandera.alt = 'Flag USA';
    } else {
      langText.textContent = 'ES';
            langText2.textContent = 'ES';

      bandera.src = 'uploads/colombia.webp'; // Vuelve a la bandera de Colombia
            bandera2.src = 'uploads/colombia.webp'; // Vuelve a la bandera de Colombia

      bandera.alt = 'Bandera Colombia';
    }
  }