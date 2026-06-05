const prevBtn  = document.getElementById('prev');    
const nextBtn  = document.getElementById('next');

const contenedores = document.querySelectorAll('.contenedor-2');

let current = 0;

function mostrar(idx) {
    contenedores.forEach(c => c.classList.remove('active'));
    contenedores[idx].classList.add('active');
}

document.getElementById('prev').onclick = () => {
    current = (current - 1 + contenedores.length) % contenedores.length;
    mostrar(current);
};

document.getElementById('next').onclick = () => {
    current = (current + 1) % contenedores.length;
    mostrar(current);
};

mostrar(0);

document.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft')  document.getElementById('prev').click();
    if (e.key === 'ArrowRight') document.getElementById('next').click();
});


function mostrar(idx) {
    contenedores.forEach(c => c.classList.remove('active'));
    contenedores[idx].classList.add('active');

    document.querySelectorAll('.dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === idx);
});

    document.getElementById('contador').textContent = (idx + 1) + '/' + contenedores.length;
}