const secciones = document.querySelectorAll('.experienciaLaboral, .Estudios');

const empresaPICNIC = document.querySelector('.empresaPICNICCREA');
const infoPICNIC = document.querySelector('.infoExtraPICNIC');

const empresaCIC = document.querySelector('.empresaCIC');
const infoCIC = document.querySelector('.infoExtraCIC');

const empresaCEf = document.querySelector('.empresaCEf');
const infoCEF = document.querySelector('.infoExtraCEF');



window.addEventListener('DOMContentLoaded', () => {

  secciones.forEach(seccion => {
    Array.from(seccion.children).forEach((child, index) => {
      if (index !== 0) child.style.display = 'none';
    });

    const titulo = seccion.querySelector('h2');
    titulo.style.cursor = 'pointer';
    titulo.addEventListener('click', () => {
      Array.from(seccion.children).forEach((child, index) => {
        if (index !== 0) {
          child.style.display = child.style.display === 'none' ? 'block' : 'none';
        }
      });
    });
  });
});

window.addEventListener('DOMContentLoaded', () => {

  infoPICNIC.style.display = 'none';

  empresaPICNIC.style.cursor = 'pointer';
  empresaPICNIC.addEventListener('click', () => {
    infoPICNIC.style.display = infoPICNIC.style.display === 'none' ? 'block' : 'none';
  });
});

window.addEventListener('DOMContentLoaded', () => {

  infoCIC.style.display = 'none';

  empresaCIC.style.cursor = 'pointer';
  empresaCIC.addEventListener('click', () => {
    infoCIC.style.display = infoCIC.style.display === 'none' ? 'block' : 'none';
  });
});

window.addEventListener('DOMContentLoaded', () => {

  infoCEF.style.display = 'none';

  empresaCEf.style.cursor = 'pointer';
    empresaCEf.addEventListener('click', () => {
    infoCEF.style.display = infoCEF.style.display === 'none' ? 'block' : 'none';
  });
});