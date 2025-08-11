const perguntasPorFase = {
      3: [
          {
                question: "1. Qual mulher juíza liderou Israel contra os cananeus??",
                options: ["Rute", "Débora", "Laila", "Dania"],
                answer: 1
            },
            {
                question: "2. Qual foi o rei que recebeu mais 15 anos de vida, depois de orar ao Senhor?",
                options: ["Urias", "Ezequias", "Dario", "Nabucodonosor"],
                answer: 1
            },
            {
                question: "3. Qual a cor do Cavalo do 4º Selo?",
                options: ["Azul", "Vermelho", "Laranja", "Amarelo"],
                answer: 3
            },
            {
                question: "4. A besta que emerge do mar tem quantos chifres, e quantas cabeças?",
                options: ["7 cifres e 10 cabeças", "10 chifres e 7 cabeças", "7 chifres e 7 cabeças", "10 chifres e 10 cabeças"],
                answer: 1
            },
            {
                question: "5. Aproximadamente, quantas pessoas ouviram a palavra de Pedro, e foram batizadas?",
                options: ["1.000", "2.500", "3.000", "700"],
                answer: 2
            },
            {
                question: "6. Quem foi o jovem que caiu da janela enquanto Paulo pregava, mas foi ressuscitado?",
                options: ["Simeão", "Tiníco", "Levi", "Êutico"],
                answer: 3
            },
            {
                question: "7. Em qual cidade Paulo pregou no Areópago?",
                options: ["Atenas", "Grécia", "Jericó", "Antioquia"],
                answer: 0
            },
            {
                question: "8. Qual rei foi transformado em um animal por 7 tempos?",
                options: ["Dario", "Beltazar", "Nabucodonosor", "Jeoaquim"],
                answer: 2
            },
            {
                question: "9. O que estava escrito na parede durante o banquete de Belsazar?",
                options: ["Mene, Tequel, Parsim!", "Parsim, Parsim, Tequel, Tequel!", "Parsim, Elohim!", "Mene, Mene, Tequel, Parsim!"],
                answer: 3
            },
            {
                question: "10. Onde Rute conheceu Boaz pela primeira vez?",
                options: ["No campo de figueiras", "No campo de Cevada", "No campo de trigo", "No campo de lavanda"],
                answer: 1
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
        nextButton.onclick = () => window.location.href = 'index.html';
    }
}

// Inicia o quiz
mostrarPergunta();
nextButton.addEventListener('click', proximaPergunta);