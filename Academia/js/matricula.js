//Comandos de Saída De Dados
document.writeln("Seja bem vindo ao sistema de matrícula da academia!<br>");

let nome = prompt("Qual seu nome?") //string
let email = prompt("Qual seu e-mail")
let telefone = prompt("Qual seu telefone")
let whatsapp = prompt("O telefone é ativo no whatsapp? (sim/não");
let endereco = prompt("Qual seu endereço");
let dataNascimento = prompt("Digite a sua data de nascimento (dd/mm/aaaa");
let sexo = prompt("Digite o seu peso inicial (em kg):");
let altura = prompt("Digite a sua altura (em metros):");

let aluno = {
    nome: nome,
    email: email,
    telefone: telefone,
    whatsapp: whatsapp.toLowerCase() === "sim",
    endereco: endereco,
    dataNascimento: dataNascimento,
    sexo: sexo,
    pesoInicial: parceFloat(pesoInicial),
    altura: parceFloat(altura)
};

//Concatenação de variável e texto
document.writeln(nome + " vamos realizar sua matrícula?!<br>")
document.writeln(email + " vamos realizar sua matrícula?!<br>")
document.writeln(email + " vamos realizar sua matrícula?!<br>")
document.writeln(telefone + " vamos realizar sua matrícula?!<br>")
document.writeln(whatsapp + " vamos realizar sua matrícula?!<br>")
document.writeln(endereco + " vamos realizar sua matrícula?!<br>")
document.writeln(dataNascimento + " vamos realizar sua matrícula?!<br>")
document.writeln(sexo + " vamos realizar sua matrícula?!<br>")
document.writeln(pesoInicial + " vamos realizar sua matrícula?!<br>")
document.writeln(altura + " vamos realizar sua matrícula?!<br>")

