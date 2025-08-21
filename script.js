// Exercício 1: Adicionando Elementos ao Array
let animais = [];

function adicionarAnimais() {
  animais.push("cachorro", "gato", "coelho");
  exibir(`Animais após push: ${animais.join(", ")}`);
}

// Exercício 2: Remover o primeiro elemento
function removerPrimeiroAnimal() {
  animais.shift();
  exibir(`Após shift: ${animais.join(", ")}`);
}

// Exercício 3: Adicionar dois no início
function adicionarNoInicio() {
  animais.unshift("leão", "tigre");
  exibir(`Após unshift: ${animais.join(", ")}`);
}

// Exercício 4: Alterar o segundo elemento
function alterarSegundoAnimal() {
  if (animais.length >= 2) {
    animais[1] = "girafa";
    exibir(`Segundo elemento alterado: ${animais.join(", ")}`);
  } else {
    exibir("Não há animais suficientes para alterar o segundo.");
  }
}

// Exercício 5: Length com frutas
let frutas = [];

function adicionarFrutas() {
  frutas = ["maçã", "banana", "laranja", "melancia"];
  exibir(`Número total de frutas: ${frutas.length}`);
}

// Exercício 6: Loop for para frutas
function listarFrutas() {
  let resultado = "Frutas:\n";
  for (let i = 0; i < frutas.length; i++) {
    resultado += `- ${frutas[i]}\n`;
  }
  exibir(resultado);
}

// Função utilitária
function exibir(mensagem) {
  document.getElementById("saida").textContent = mensagem;
}
