// LISTA DE TUS FOTOS: Aquí cambias el nombre y la fecha
const misFotos = [
    { url: 'foto1.jpg', fecha: '16 de Abril, 2026' },
    { url: 'foto2.jpg', fecha: '20 de Abril, 2026' },
    { url: 'foto3.jpg', fecha: '23 de Abril, 2026' }
];

let indice = 0;

const imgElemento = document.getElementById('foto-actual');
const fechaElemento = document.getElementById('fecha-foto');
const btnIzq = document.getElementById('btn-izq');
const btnDer = document.getElementById('btn-der');

function actualizar() {
    imgElemento.src = misFotos[indice].url;
    fechaElemento.innerText = misFotos[indice].fecha;
}

// Al iniciar
actualizar();

btnIzq.onclick = () => {
    indice = (indice - 1 + misFotos.length) % misFotos.length;
    actualizar();
};

btnDer.onclick = () => {
    indice = (indice + 1) % misFotos.length;
    actualizar();
};
