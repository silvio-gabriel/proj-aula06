function contarPares() {
    const numeros = [1, 4, 7, 10, 16];
    let quantidadePares = 0;

    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] % 2 === 0) {
            quantidadePares++;
        }
    }
    alert("Quantidade de números pares: " + quantidadePares);
}