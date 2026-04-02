const slides = document.querySelectorAll('.slide');
const btnProximo = document.querySelector('.proximo');
const btnAnterior = document.querySelector('.anterior');
let slideAtual = 0;

function mostrarSlide(indice) {
    slides[slideAtual].classList.remove('ativo');
    slideAtual = (indice + slides.length) % slides.length;
    slides[slideAtual].classList.add('ativo');
}

btnProximo.addEventListener('click', () => mostrarSlide(slideAtual + 1));
btnAnterior.addEventListener('click', () => mostrarSlide(slideAtual - 1));