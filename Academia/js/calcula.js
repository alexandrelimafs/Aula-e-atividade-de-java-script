//Comandos de Saída De Dados
document.writeln("Oi maromba! Seja bem vindo a academia SisiFit! Treine na melhor academia da região!<br>")

//Comandoa de Entrada de Dados e Armazenamento
let nome = prompt("Qual seu nome?:"); //string
let idade = parceInt(prompit("Qual sua idade?")) //valores inteiros
let sexo = prompit("Qual seu sexo? F para feminino ou M para masculino")
let altura = parseFloat(prompt("Qual sua altura?:")) //Números reais

//Processamento
//para homens: (72.7 * altura) - 58
//para mulheres:(62.1 * altura) - 44.7

if(sexo == "F" || sexo=="f"){
    let pesoIdeal = (62.1 * altura) - 44.7
}else{
    let pesoIdeal = (72.7 * altura) - 58
    document.writeIn("Seu peso ideal é: " + pesoIdeal)
}
//document.writeIn("Seu peso ideal é: " + pesoIdeal)

//-------------------------------------------------------------------------------------------------------------------------------------------------

//1.
let numero = parseInt(prompt("Digite um número inteiro:"));

if (numero > 0) {
    alert("O número é positivo.");
} else if (numero < 0) {
    alert("O número é negativo.");
} else {
    alert("O número é nulo (zero).");
}


//2.
let idade = parseInt(prompt("Digite sua idade:"));

if (idade < 16) {
    alert("Você não pode votar.");
} else if ((idade >= 18 && idade <= 70)) {
    alert("O voto é obrigatório.");
} else {
    alert("O voto é opcional.");
}

//3.
let numero = parseInt(prompt("Digite um número inteiro"));

if (numero % 2 === 0) {
    alert("Número par")
} else{
    alert("Número impar")
}