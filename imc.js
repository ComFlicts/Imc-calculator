const prompt = require("prompt-sync")();


function imc(peso, altura) {
    var resultado = peso / (altura * altura)
    var arrendondado = resultado.toFixed(2)
    if (arrendondado < 18.5) {
        return "Baixo peso"

    }

    if (arrendondado > 18.5 && arrendondado < 24.9) {
        return "Peso normal"
    }

    if (arrendondado > 25 && arrendondado < 29.9) {
        return `Sobrepeso, imc:${arrendondado}`
    }

    return "Obeso"
}

var alturaUsuario = prompt("qual a sua altura?")

var pesoUsuario = prompt("qual a seu peso?")

var resultado = imc(pesoUsuario, alturaUsuario)

console.log(`seu imc e ${resultado}`)