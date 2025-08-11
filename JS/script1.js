const perguntasPorFase = {
    1: [
          {
                question: "1. De acordo com a Bíblia, quem crio o Mundo?",
                options: ["Moisés", "Deus", "Abraão", "Adão"],
                answer: 1
            },
            {
                question: "2. Qual é o primeiro livro da Bíblia?",
                options: ["Romanos", "1Tessalonicenses", "Gênesis", "Rute"],
                answer: 2
            },
            {
                question: "3. Adão teve uma mulher, qual era o nome dela?",
                options: ["Ana", "Maria", "Joana", "Eva"],
                answer: 3
            },
            {
                question: "4. Qual animal falou com Eva no Jardim do Éden?",
                options: ["Serpente", "Aranha", "Peixe", "Leão"],
                answer: 0
            },
            {
                question: "5. Quantos livros tem a Bíblia?",
                options: ["67", "66", "62", "89"],
                answer: 1
            },
            {
                question: "6. Quem construiu a Arca, para proteger os animais e sua família de um dilúvio?",
                options: ["Lameque", "Caim", "Noé", "Pilatos"],
                answer: 2
            },
            {
                question: "7. Qual o nome da mãe de Jesus?",
                options: ["Maria", "Miriã", "Marta", "Ana"],
                answer: 0
            },
            {
                question: "8. Quantos discípulos Jesus teve?",
                options: ["11", "13", "12", "15"],
                answer: 2
            },
            {
                question: "9. Onde Jesus nasceu?",
                options: ["Cafarnaum", "Sodoma", "Belém", "Jerusalém"],
                answer: 2
            },
            {
                question: "10. Qual o maior livro da Bíblia?",
                options: ["Salmos", "Isaías", "Deuteronômio", "Zacarias"],
                answer: 0
            }
        ]
};

const faseAtual = parseInt(document.currentScript.getAttribute('data-fase'));
const perguntas = perguntasPorFase[faseAtual];
let perguntaAtual = 0;
let pontuacao = 0;
const quizContent = document.getElementById('quiz-content');
const nextButton = document.getElementById('next-btn');

// Mostra a pergunta atual
function mostrarPergunta() {
    const pergunta = perguntas[perguntaAtual];
    quizContent.innerHTML = `
        <div class="question">${pergunta.question}</div>
        <div class="options">
            ${pergunta.options.map((opcao, index) => 
                `<div class="option" onclick="selecionarResposta(${index})">${opcao}</div>`
            ).join('')}
        </div>
    `;
    nextButton.classList.add('hidden');
}

// Processa a resposta selecionada
function selecionarResposta(selecionada) {
    const pergunta = perguntas[perguntaAtual];
    const opcoes = document.querySelectorAll('.option');
    
    opcoes.forEach((opcao, index) => {
        if (index === pergunta.answer) {
            opcao.classList.add('correct');
        } else {
            opcao.classList.add('incorrect');
        }
        opcao.style.pointerEvents = 'none';
    });
    
    if (selecionada === pergunta.answer) pontuacao++;
    
    nextButton.classList.remove('hidden');
}

// Avança para próxima pergunta ou mostra resultado
function proximaPergunta() {
    perguntaAtual++;
    if (perguntaAtual < perguntas.length) {
        mostrarPergunta();
    } else {
        mostrarResultado();
    }
}

// Mostra o resultado final da fase
function mostrarResultado() {
    const proximaFase = faseAtual < 3 ? faseAtual + 1 : null;
    
    quizContent.innerHTML = `
        <div id="result">
            <h2>Fase ${faseAtual} Concluída!</h2>
            <p>Você acertou ${pontuacao} de ${perguntas.length}</p>
        </div>
    `;
    
    if (proximaFase) {
        nextButton.textContent = 'Próxima Fase';
        nextButton.onclick = () => window.location.href = `fase${proximaFase}.html`;
    } else {
        nextButton.textContent = 'Voltar ao Início';
        nextButton.onclick = () => window.location.href = 'fase2.html';
    }
}

// Inicia o quiz
mostrarPergunta();
nextButton.addEventListener('click', proximaPergunta);