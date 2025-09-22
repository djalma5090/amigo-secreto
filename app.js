let listaAmigos = [];

function adicionarAmigo(){
    let inputAmigo = document.getElementById('amigo');
    let nomeAmigo = inputAmigo.value.trim();
    
    if (nomeAmigo === '') {
        alert('Digite um valor válido');
    }
    if (listaAmigos.includes(nomeAmigo)) {
        alert('Este nome já existe');
    }
    listaAmigos.push(nomeAmigo);
    inputAmigo.value = '';
    atualizarListaAmigos();
}

function atualizarListaAmigos(){
    let atualListaAmigos = document.getElementById('listaAmigos');
    atualListaAmigos.innerHTML = '';
    
    let amigo = 0;
    while (amigo < listaAmigos.length) {
        listaElement.innerHTML += `${listaAmigos[amigo]}`;
        amigo++;
    }    
}
function sortearAmigo(){

    let amigoAleatorio = Math.floor(Math.random() * listaAmigos.length);
    let amigoSorteado = listaAmigos[amigoAleatorio];
    
    let resultadoSorteio = document.getElementById('resultado');
    resultadoSorteio.innerHTML = `Amigo sorteado: ${amigoSorteado}`;

    listaAmigos = [];
    atualizarListaAmigos();
}
