//Exercício 1
// cria a variável frase
//const frase = "Aprender JavaScript é divertido!";

//const { listenerCount } = require("process");

// exibe no console o número de caracteres
//console.log("Número de caracteres:", frase.length); // Saída: 32

//Exercício 2
//const frase = "JavaScript é demais!";

// caractere no índice 0
//console.log("Caractere no índice 0:", frase[0]);

// caractere no índice 10
//console.log("Caractere no índice 10:", frase[10]);
//Posso usar uma única frase console.log("Na posição 0 está a letra ${frase[0]} \n e na posição 10 ${frase[10]})";

//Exercício 3
//var texto = "A Lais é a melhor formadora do mundo";
// Para maiúsculas
//var textoMaiusculo = texto.toUpperCase();
//console.log(textoMaiusculo); // Saída: "A LAIS É A MELHOR FORMADORA DO MUNDO"

// Para minúsculas
//var textoMinusculo = texto.toLowerCase();
//console.log(textoMinusculo); // Saída: "a lais é a melhor formadora do mundo"

//Exercício 4
//let comunicado = "Eu adoro programar em JAVA!";
//let = comunicado.replace("JAVA", "JavaScript");
//console.log(comunicado); // Saída: "Eu adoro programar em JAVA!"

//Exercício 5
//let pratica = "A prática leva a perfeição";
//console.log(pratica.includes("perfeição")); // Saída: true
//console.log(pratica.includes("intenção")); // Saída: false

//Exercício 6
//const frutas = "Banana, Maçã, Laranja, Uva, Abacaxi"; 
//const listaFrutas = frutas.split(", ");
//console.log(listaFrutas); // Saída: ["Banana", "Maçã", "Laranja", "Uva", "Abacaxi"]

//Exercício 7
//let programador = "Front-End Developer";
//let extrair = programador.slice(10);
//console.log(extrair);

//Exercício 8
//let nome = "Vinicius";
//let sobrenome = "Santos";
//let idade = 40;
//let cidade = "Juiz de Fora";
//let mensagem = `Olá, meu nome é ${nome} ${sobrenome}, tenho ${idade} anos e nasci em ${cidade}.`;
//console.log(mensagem);

//Exercício 9
//let espacos = "         Espaços são chatos          ";
//let semEspacos = espacos.trim();
//console.log(semEspacos);

//Exercício 10
//let nome = "Vinicius";
//let idade = 40;
//let profissao = "Desenvolvedor Front-End";
//let informacao = `Meu nome é ${nome}, tenho ${idade} anos e sou ${profissao}.`;
//console.log(informacao);

//Exercício 11
//let preco = 50;
//let quantidade = 3;
//let informacao = `O preço total é de R$${preco * quantidade}.`;
//console.log(informacao);

//Exercício 12
const frase = "JavaScript é incrível!";
const contador = (frase.match(/i|í/gi) || []).length;
console.log(`A letra "i" (incluindo í) aparece ${contador} vezes.`);
