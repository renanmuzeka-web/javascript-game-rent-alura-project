function alterarStatus(id) {
    let gameClicado = document.getElementById(`game-${id}`);
    let imagem = gameClicado.querySelector(`.dashboard__item__img`);
    let botao = gameClicado.querySelector(`.dashboard__item__button`);

    if (imagem.classList.contains('dashboard__item__img--rented')) {
        if (confirm('Voce tem certeza de que deseja devolver?'));
        imagem.classList.remove('dashboard__item__img--rented');
        botao.textContent = 'Alugar';
        botao.classList.remove('dashboard__item__button--return');
    } else {
        imagem.classList.add('dashboard__item__img--rented');
        botao.textContent = 'Devolver';
        botao.classList.add('dashboard__item__button--return');
    }

}

function jogosAlugados() {

}

function inverterTexto(texto) {
    let textoinvertido = texto.split('').reverse().join('');
    if (texto = textoinvertido) {
        alert('A palavra é um palíndromo');
    } else {
        alert('A palavra não é um palíndromo');
    }
}