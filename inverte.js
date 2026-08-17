const prompt = require("prompt-sync")();

let tamanho = Number(prompt("Quantos elementos terá o vetor? "));
let vetor = [];

for (let i = 0; i < tamanho; i++) {
    vetor[i] = Number(prompt("Digite o elemento da posição " + i + ": "));
}

console.log("Antes: " + vetor);

let inicio = 0;
let fim = vetor.length - 1;

while (inicio < fim) {
    let temp = vetor[inicio];
    vetor[inicio] = vetor[fim];
    vetor[fim] = temp;
    inicio = inicio + 1;
    fim = fim - 1;
}

console.log("Depois: " + vetor);