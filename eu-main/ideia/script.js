// Seletores de elementos HTML
const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

// Array de objetos com as perguntas e alternativas sobre IA
const perguntas = [
  {
    enunciado: "Qual é o seu maior medo em relação ao avanço da inteligência artificial?",
    alternativas: ["Substituição de empregos por automação.", "Uso da IA para vigilância e controle social."]
  },
  {
    enunciado: "Você acredita que a IA pode, um dia, desenvolver consciência?",
    alternativas: ["Sim, é uma evolução natural da tecnologia.", "Não, a consciência é uma característica unicamente humana."]
  },
  {
    enunciado: "Se você pudesse usar a IA para resolver um problema global, qual seria sua prioridade?",
    alternativas: ["Combate às mudanças climáticas.", "Descoberta de curas para doenças incuráveis."]
  },
  {
    enunciado: "Qual dos seguintes cenários sobre IA te parece mais promissor?",
    alternativas: ["Assistentes virtuais que entendem emoções humanas.", "Carros autônomos que reduzem acidentes de trânsito."]
  },
  {
    enunciado: "O que é mais importante ao se desenvolver uma IA?",
    alternativas: ["Sua capacidade de processar dados rapidamente.", "O alinhamento com princípios éticos e morais."]
  }
];

// Variável para controlar o índice da pergunta atual
let indiceAtual = 0;

// Função para exibir a pergunta atual na tela
function mostrarPergunta() {
  const perguntaAtual = perguntas[indiceAtual];
  caixaPerguntas.textContent = perguntaAtual.enunciado; // Define o texto do enunciado

  caixaAlternativas.innerHTML = ""; // Limpa as alternativas anteriores

  // Cria e adiciona os botões para cada alternativa
  perguntaAtual.alternativas.forEach((alternativa, index) => {
    const botao = document.createElement("button");
    botao.textContent = alternativa;
    botao.addEventListener("click", () => escolherAlternativa(index)); // Adiciona evento de clique
    caixaAlternativas.appendChild(botao);
  });
}

// Função para lidar com a escolha de uma alternativa
function escolherAlternativa(indiceEscolhido) {
  // Aqui você pode adicionar lógica para verificar se a resposta está correta,
  // adicionar pontuação, etc. (se for o caso, ficaria entre esta linha e a próxima).

  indiceAtual++; // Avança para a próxima pergunta

  // Verifica se ainda há perguntas a serem exibidas ou se o quiz terminou
  if (indiceAtual < perguntas.length) {
    mostrarPergunta(); // Mostra a próxima pergunta
  } else {
    mostrarResultado(); // Exibe o resultado final do quiz
  }
}

// Função para exibir o resultado final do quiz
function mostrarResultado() {
  caixaPerguntas.style.display = "none"; // Oculta a caixa de perguntas
  caixaAlternativas.style.display = "none"; // Oculta as alternativas
  textoResultado.textContent = "Parabéns! Você completou o quiz e refletiu sobre o futuro da IA."; // Define a mensagem de resultado
  caixaResultado.style.display = "block"; // Exibe a caixa de resultado
}

// Inicia o quiz exibindo a primeira pergunta
mostrarPergunta();