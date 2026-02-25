const Habilidades = document.querySelectorAll('.habilidades');
const columnaL = document.querySelector('.columnaL');
const columnaR = document.querySelector('.columnaR');

const Artes = document.querySelector('.itemArtes');
const infoArtes = Artes.querySelector('.infoArtes');
const h3Artes = Artes.querySelector('h3');

const Progra = document.querySelector('.itemProgra');
const infoProgra = Progra.querySelector('.infoProgra');
const h3Progra = Progra.querySelector('h3');

const Video = document.querySelector('.itemVideo');
const infoVideo = Video.querySelector('.infoVideo');
const h3Video = Video.querySelector('h3');

const Sonido = document.querySelector('.itemSonido');
const infoSonido = Sonido.querySelector('.infoExtra'); // revisa que tu clase sea la correcta
const h3Sonido = Sonido.querySelector('h3');

const TresD = document.querySelector('.item3D');
const info3D = TresD.querySelector('.info3D');
const h3TresD = TresD.querySelector('h3');


const Lenguas = document.querySelector('.ItemLenguas');
const infoLenguas = Lenguas.querySelector('.infoLenguas');
const h3Lenguas = Lenguas.querySelector('h3');




window.addEventListener('DOMContentLoaded', () => {

  columnaL.style.display = 'none';
  columnaR.style.display = 'none';

  Habilidades.forEach(seccion => {
    const titulo = seccion.querySelector('h2');
    titulo.style.cursor = 'pointer';
    titulo.addEventListener('click', () => {
      columnaL.style.display = columnaL.style.display === 'none' ? 'block' : 'none';
      columnaR.style.display = columnaR.style.display === 'none' ? 'block' : 'none';
    });
  });

  function toggleItem(h3, info) {
    info.style.display = 'none';
    h3.style.cursor = 'pointer';
    h3.addEventListener('click', () => {
      info.style.display = info.style.display === 'none' ? 'block' : 'none';
    });
  }

  toggleItem(h3Artes, infoArtes);
  toggleItem(h3Progra, infoProgra);
  toggleItem(h3Video, infoVideo);
  toggleItem(h3Sonido, infoSonido);
  toggleItem(h3TresD, info3D);
  toggleItem(h3Lenguas, infoLenguas);

});