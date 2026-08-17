const prompt = require("prompt-sync")()

let vetor = []

// informa os valores
for (let i = 0; i < 5; i++) {
    vetor[i] = Number(
        prompt("Informe o " + (i + 1) + "º valor: ")
    )
}

console.log("Vetor original: " + vetor)

// ordena os vetores
for (let i = 0; i < vetor.length - 1; i++) {
    for (let j = 0; j < vetor.length - 1 - i; j++) {
        if (vetor[j] > vetor[j + 1]) {
            let temp = vetor[j]
            vetor[j] = vetor[j + 1]
            vetor[j + 1] = temp
        }
    }
}

console.log("Vetor ordenado: " + vetor)