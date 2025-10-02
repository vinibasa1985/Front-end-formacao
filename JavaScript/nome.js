const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite seu primeiro nome: ", function(firstName) {
    rl.question("Digite seu sobrenome: ", function(lastName) {
        console.log("Nome completo: " + firstName + " " + lastName);
        rl.close();
    });
});
