const perguntasPorFase = {
    2: [
          {
                question: "1. Quem libertou o povo de Israel do Egito?",
                options: ["Moisés", "Noé", "Abraão", "João"],
                answer: 0
            },
            {
                question: "2. Quais foram os filhos de Noé?",
                options: ["Sem, João, Lucas", "Cam, Jafé, Som", "Sem, Cam, Jafé", "Pedro, Tiago, João"],
                answer: 2
            },
            {
                question: "3. Quem escreveu a maior parte dos livros do Novo Testamento??",
                options: ["Paulo", "Pedro", "Davi", "Daniel"],
                answer: 0
            },
            {
                question: "4. Qual profeta teve a visão de um vale de ossos secos??",
                options: ["Ezequiel", "Jeremias", "Paulo", "Urias"],
                answer: 0
            },
            {
                question: "5. Quem negou Jesus três vezes?",
                options: ["Judas", "Pedro", "Tomé", "João"],
                answer: 1
            },
            {
                question: "6. Qual destes não é um livro da Bíblia?",
                options: ["Atos", "2Coríntios", "Maria", "Filemom"],
                answer: 2
            },
            {
                question: "7. Quem foi vendido como escravo por seus irmãos e depois se tornou governador do Egito??",
                options: ["José", "João", "Jessé", "Rubem"],
                answer: 0
            },
            {
                question: "8. Quem escreveu o livro de Apocalipse?",
                options: ["Paulo", "Pedro", "João", "Lucas"],
                answer: 2
            },
            {
                question: "9. Qual era a profissão de Mateus antes de seguir Jesus?",
                options: ["Pescador", "Carpinteiro", "Publicano", "Médico"],
                answer: 2
            },
            {
                question: "10. Quantos dias Jesus ficou no deserto em jejum antes de ser tentado??",
                options: ["24", "50", "39", "40"],
                answer: 3
            }
        ]
};

// Configurações do quiz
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
        nextButton.onclick = () => window.location.href = 'fase3.html';
    }
}

// Inicia o quiz
mostrarPergunta();
nextButton.addEventListener('click', proximaPergunta);