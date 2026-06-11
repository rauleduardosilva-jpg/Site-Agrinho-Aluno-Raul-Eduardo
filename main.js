// ==========================================================================
// FUNCIONALIDADE 1: MENU RESPONSIVO (HAMBÚRGUER)
// ==========================================================================
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

// Ouve o clique no botão de menu e alterna a classe 'open' configurada no CSS
menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    
    // Altera o ícone dinamicamente entre barras e fechar (X)
    const icon = menuToggle.querySelector('i');
    if (navMenu.classList.contains('open')) {
        icon.className = 'fa-solid fa-xmark';
    } else {
        icon.className = 'fa-solid fa-bars';
    }
});

// Fecha o menu automaticamente quando o usuário clica em qualquer link
document.querySelectorAll('.nav-link, .nav-btn').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        menuToggle.querySelector('i').className = 'fa-solid fa-bars';
    });
});


// ==========================================================================
// FUNCIONALIDADE 2: JOGO DO QUIZ (SUSTENTABILIDADE E TECNOLOGIA)
// ==========================================================================

// Banco de dados contendo as perguntas, alternativas e o índice correto
const quizData = [
    {
        question: "Qual dessas tecnologias é usada para monitorar a plantação voando bem alto?",
        options: ["Robôs subterrâneos", "Drones Voadores", "Tratores movidos a corda", "Satélites de papel"],
        correct: 1
    },
    {
        question: "O que significa usar a 'Água Consciente' na agricultura?",
        options: ["Deixar chover o dia todo", "Regar apenas à noite", "Gastar apenas a quantidade que a planta realmente precisa", "Não molhar as plantas"],
        correct: 2
    },
    {
        question: "De onde vem a Energia Limpa utilizada nas fazendas do futuro?",
        options: ["Do Sol e do Vento", "Pilhas comuns", "Queima de carvão", "Geradores antigos barulhentos"],
        correct: 0
    }
];

// Mapeamento dos elementos do HTML que serão modificados
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const questionBox = document.getElementById('question-box');
const resultBox = document.getElementById('result-box');
const resultTitle = document.getElementById('result-title');
const resultText = document.getElementById('result-text');
const restartBtn = document.getElementById('restart-btn');

// Variáveis de controle de pontuação e estado do jogo
let currentQuestionIndex = 0;
let score = 0;
let acceptAnswers = true; // Impede cliques múltiplos na mesma pergunta

// Função que monta a pergunta atual na tela
function loadQuestion() {
    acceptAnswers = true;
    optionsContainer.innerHTML = ''; // Limpa as alternativas anteriores
    
    const currentQuestion = quizData[currentQuestionIndex];
    questionText.textContent = `${currentQuestionIndex + 1}. ${currentQuestion.question}`;
    
    // Cria um botão estilizado para cada alternativa disponível
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.classList.add('option-btn');
        button.textContent = option;
        // Adiciona um evento de clique chamando a checagem da resposta
        button.addEventListener('click', () => selectAnswer(index, button));
        optionsContainer.appendChild(button);
    });
}

// Função executada quando o usuário clica em uma alternativa
function selectAnswer(selectedIndex, selectedButton) {
    if (!acceptAnswers) return; // Se já clicou, ignora outros cliques
    acceptAnswers = false;
    
    const currentQuestion = quizData[currentQuestionIndex];
    const allButtons = optionsContainer.querySelectorAll('.option-btn');
    
    // Verifica se acertou ou errou
    if (selectedIndex === currentQuestion.correct) {
        selectedButton.classList.add('correct');
        score++;
    } else {
        selectedButton.classList.add('wrong');
        // Mostra visualmente qual era a alternativa correta
        allButtons[currentQuestion.correct].classList.add('correct');
    }
    
    // Aguarda 2 segundos para o aluno ver o resultado e passa para a próxima etapa
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizData.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }, 2000);
}

// Exibe a tela de resultado final
function showResults() {
    questionBox.classList.add('hide'); // Esconde a caixa de perguntas
    resultBox.classList.remove('hide'); // Mostra a caixa de resultados
    
    // Altera a mensagem dependendo do desempenho do aluno
    if (score === quizData.length) {
        resultTitle.textContent = "🏆 Super Herói do Campo!";
    } else if (score >= quizData.length / 2) {
        resultTitle.textContent = "🌱 Muito bem, Protetor da Natureza!";
    } else {
        resultTitle.textContent = "📚 Vamos Estudar Mais um Pouco?";
    }
    
    resultText.textContent = `Você acertou ${score} de ${quizData.length} perguntas.`;
}

// Reseta as variáveis do jogo para recomeçar do zero
restartBtn.addEventListener('click', () => {
    currentQuestionIndex = 0;
    score = 0;
    resultBox.classList.add('hide');
    questionBox.classList.remove('hide');
    loadQuestion();
});

// Inicializa o quiz assim que a página é carregada
loadQuestion();