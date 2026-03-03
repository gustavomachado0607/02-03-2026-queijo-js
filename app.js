// let nome = "Elias"
// let numero = 10
// if (numero == "10") {
//     console.log("Caiu no primeiro if");



// }
// else {
//     console.log("Caiu no else")
// }
// == Comparação de valor
// === Comparação valor e tipo
// Maior que >
// Maior igual que >=
// Menor que <
// Menor que <=
// Escreva um programa para ler 2 valores (considere que não serão informados valores iguais) e diga o maior

// let numeroo1 = 10
// let numero2 = 20

// if(numero1 > numero2) {
//     console.log("Numero 1 maior que numero 2");

// } else {
//     console.log("Numero 2 maior que numero 1");

//  }

// let anoNascimento = 2000
// let idade = 2026 - anoNascimento

// if(idade >= 16) {
//     console.log("Consegue votar");

// } else{
//     console.log("Não consegue votar");

// }

// early return

// let senhaValida = 1234

// if(senhaValida == 1234) {
//     console.log("Senha válida");

// } else {
//     console.log("Senha inválida");

// }

// let NumeroMacas = 13
// let valor1 = 0.25
// let valor2 = 0.30
// if(numeroMacas>=12 ){
//     console.log(`Valor total: ${valor1*numeroMacas}`);

// } else{
//     console.log(`Valor total: ${valor2*numeroMacas}`);

// }

// let numeroMacas = Number(prompt("Digite numero maças:"))

// if(numeroMacas>=12) {
//     let valorTotal = 0.3*numeroMacas
//     let valorConvertido = valorTotal.toFixed(2)
//     let div = document.createElement("div")
//     let body = document.querySelector("body")
//     div.innerHTML = `<p>${valorConvertido}</p>`
//     body.appendChild(div)

// } else {
//     let valorTotal = 0.25*numeroMacas
//     let valorConvertido = valorTotal.toFixed(2)
//     let div = document.createElement("div")
//     let body = document.querySelector("body")
//     div.innerHTML = `<p>${valorConvertido}</p>`
//     body.appendChild(div)
// }

// let valor1 = 10
// let valor2 = 20
// let valor3 = 30

// // Operador "E" &&
// if(valor1 > valor2 && valor1 > valor3) {
//     console.log(`${valor3}< ${valor2} <${valor1}`);

// } else if (valor2 > valor1 && valor2 > valor3) {
//     console.log("Valor 2 maior que todes");

// } else {
//     console.log("Valor 3 maior que todes");

// }

// let altura = 1.70
// let genere = "Masculino"

// if(genere === "Masculino") {
//     let pesoIdeal = (72.7 * altura) - 58
//     console.log(`Peso ideal: ${pesoIdeal}`);

// } else if (genere === "Feminino") {
//     let pesoIdeal = (62.1 * altura) - 44.7
//     console.log(`Peso ideal: ${pesoIdeal.toFixed(2)}`);
// } else {
//     console.log("Digite um gênero válido");

// }
//EXERCICIOS
// let valor1 = 10
// let valor2 = 20
// let valor3 = 30

// let media = (valor1+valor2+valor3)/3
// console.log(media);

//9.--------------------------------------------------
// let valor1 = -7
// if (valor1 >= 0){
//     console.log("Voce digitou um número positivo.");

// } else {
//     console.log("Voce digitou um numero negativo");

// }

//10.--------------------------------------------------
// let valor1 = 0
// if (valor1 > 0) {
//     console.log("Você digitou um número positivo");
// } else if (valor1 < 0) {
//     console.log("Você digitou um número negativo");
    
// } else {
//     console.log("Esse numero é zero");
    
// }
//11.--------------------------------------------------
// let nota1 = 6.5
// let nota2 = 5.5
// let nota3 = 8.0
// let media = (nota1+nota2+nota3)/3

// console.log(media);

// if(media >= 7){
//     console.log("ALUNO APROVADO");
    
// } else {
//     console.log("ALUNO REPROVADO");
    
// }
//12.--------------------------------------------------
// let nota1 = 7.5
// let nota2 = 2.5
// let nota3 = 3.0
// let media = (nota1+nota2+nota3)/3

// console.log(media.toFixed(2));

// if(media >= 7){
//     console.log("ALUNO APROVADO");
    
// } else if (media >=5 && media < 7){
//     console.log("ALUNO EM RECUPERAÇÃO");
    
// } else {
//     console.log("ALUNO REPROVADO");
    
// }
//13.--------------------------------------------------
// let numero = 7
// if (numero % 2 === 0) {
//   console.log("O número é par");
// } else {
//   console.log("O número é ímpar");
// }
//14.--------------------------------------------------
// let valor1 = 1
// let valor2 = 9
// let valor3 = 3

// if(valor1 > valor2 && valor1 > valor3) {
//     console.log(`Valor 1 é o maior`);

// } else if (valor2 > valor1 && valor2 > valor3) {
//     console.log("Valor 2 é o maior");

// } else {
//     console.log("Valor 3 é o maior");

// }
//15.--------------------------------------------------
// let idade = 6

// if(idade >= 18){
//     console.log("Adulto");
    
// } else if (idade >=14){
//     console.log("Juvenil");
    
// } else if (idade >=9) {
//     console.log("Infantil");
    
// } else{
//     console.log("Mirim");
    
// }

//16.--------------------------------------------------
// let valor1 = 8
// let valor2 = 14
// let soma = valor1 + valor2

// if(soma > 20){
//     console.log(soma + 8);
    
// } else {
//     console.log(soma - 5);
    
// }
// 17.--------------------------------------------------
// let produto = 35
// console.log("Valor do produto:" + " "+ produto);
// console.log("Valor da venda: ");

// if (produto < 20){
//     console.log(produto + (produto*0.45));
    
// } else {
//     console.log(produto + (produto*0.30));
    
// }
// let numero = 12
// if (numero %3 === 0 && numero%4 === 0) {
//     console.log("mar menino");
    

// } else if (numero %4 === 0) {
// console.log("menino");
    

// }else if (numero %3 === 0) {
//     console.log("mar");
    
// }

// for (let index = 1; index <= 100; index++) {
//     const element = array[index];
//     if(index%3===0 && index%4===0) {
//         console.log(`mar menino : ${index}`);
        
//     }
    
// }

