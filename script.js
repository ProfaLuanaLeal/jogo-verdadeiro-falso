// Classe principal do jogo
class TrueFalseGame {
    constructor() {
        this.questions = [
            {
                question: "O Sol é uma estrela.",
                answer: true,
                explanation: "Correto! O Sol é uma estrela de tamanho médio localizada no centro do nosso sistema solar."
            },
            {
                question: "Os pinguins vivem no Polo Norte.",
                answer: false,
                explanation: "Incorreto! Os pinguins vivem principalmente no Polo Sul (Antártica) e em regiões do hemisfério sul."
            },
            {
                question: "A água ferve a 100°C ao nível do mar.",
                answer: true,
                explanation: "Correto! A água ferve a 100°C (212°F) ao nível do mar sob pressão atmosférica normal."
            },
            {
                question: "Existem mais de 7 bilhões de pessoas no mundo.",
                answer: true,
                explanation: "Correto! A população mundial ultrapassou os 7 bilhões em 2011 e continua crescendo."
            },
            {
                question: "A Grande Muralha da China é visível da Lua.",
                answer: false,
                explanation: "Incorreto! Este é um mito comum. A Grande Muralha não é visível da Lua a olho nu."
            },
            {
                question: "Os tubarões são mamíferos.",
                answer: false,
                explanation: "Incorreto! Os tubarões são peixes cartilaginosos, não mamíferos."
            },
            {
                question: "O coração humano tem quatro câmaras.",
                answer: true,
                explanation: "Correto! O coração humano possui quatro câmaras: dois átrios e dois ventrículos."
            },
            {
                question: "A velocidade da luz é aproximadamente 300.000 km/s.",
                answer: true,
                explanation: "Correto! A velocidade da luz no vácuo é aproximadamente 299.792.458 metros por segundo."
            },
            {
                question: "O Brasil é o maior país da América do Sul.",
                answer: true,
                explanation: "Correto! O Brasil ocupa cerca de 47% do território sul-americano."
            },
            {
                question: "Os diamantes são feitos de carbono comprimido.",
                answer: true,
                explanation: "Correto! Os diamantes são formados por carbono cristalizado sob alta pressão e temperatura."
            },
            {
                question: "A Torre Eiffel foi construída para a Exposição Universal de 1889.",
                answer: true,
                explanation: "Correto! A Torre Eiffel foi construída como entrada da Exposição Universal de 1889 em Paris."
            },
            {
                question: "Os golfinhos são peixes.",
                answer: false,
                explanation: "Incorreto! Os golfinhos são mamíferos aquáticos, não peixes."
            },
            {
                question: "A Lua é maior que Plutão.",
                answer: true,
                explanation: "Correto! A Lua tem um diâmetro de 3.474 km, enquanto Plutão tem 2.374 km."
            },
            {
                question: "O Monte Everest fica no Nepal.",
                answer: true,
                explanation: "Correto! O Monte Everest está localizado na fronteira entre Nepal e Tibet (China)."
            },
            {
                question: "Os humanos usam apenas 10% do cérebro.",
                answer: false,
                explanation: "Incorreto! Este é um mito. Os humanos usam praticamente todo o cérebro, mesmo durante tarefas simples."
            }
        ];
        
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.gameQuestions = [];
        this.totalQuestions = 10;
        this.isGameActive = false;
        
        this.initializeElements();
        this.initializeGame();
    }
    
    initializeElements() {
        // Elementos do DOM
        this.questionText = document.getElementById('question-text');
        this.trueBtn = document.getElementById('true-btn');
        this.falseBtn = document.getElementById('false-btn');
        this.scoreElement = document.getElementById('score');
        this.currentQuestionElement = document.getElementById('current-question');
        this.totalQuestionsElement = document.getElementById('total-questions');
        this.feedbackElement = document.getElementById('feedback');
        this.progressElement = document.getElementById('progress');
        this.gameArea = document.getElementById('game-area');
        this.gameOverArea = document.getElementById('game-over');
        this.finalScoreElement = document.getElementById('final-score');
        this.finalTotalElement = document.getElementById('final-total');
        this.performanceMessageElement = document.getElementById('performance-message');
        this.restartBtn = document.getElementById('restart-btn');
        
        // Event listeners
        this.trueBtn.addEventListener('click', () => this.answerQuestion(true));
        this.falseBtn.addEventListener('click', () => this.answerQuestion(false));
        this.restartBtn.addEventListener('click', () => this.restartGame());
        
        // Adicionar efeitos de teclado
        document.addEventListener('keydown', (e) => {
            if (!this.isGameActive) return;
            
            if (e.key === 'ArrowLeft' || e.key === '1') {
                this.answerQuestion(true);
            } else if (e.key === 'ArrowRight' || e.key === '2') {
                this.answerQuestion(false);
            }
        });
    }
    
    initializeGame() {
        // Selecionar perguntas aleatórias
        this.gameQuestions = this.shuffleArray([...this.questions]).slice(0, this.totalQuestions);
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.isGameActive = true;
        
        // Atualizar interface
        this.updateUI();
        this.displayCurrentQuestion();
        
        // Mostrar área do jogo
        this.gameArea.style.display = 'block';
        this.gameOverArea.style.display = 'none';
    }
    
    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }
    
    displayCurrentQuestion() {
        if (this.currentQuestionIndex >= this.gameQuestions.length) {
            this.endGame();
            return;
        }
        
        const currentQuestion = this.gameQuestions[this.currentQuestionIndex];
        
        // Animação de entrada da pergunta
        this.questionText.style.opacity = '0';
        this.questionText.style.transform = 'translateX(30px)';
        
        setTimeout(() => {
            this.questionText.textContent = currentQuestion.question;
            this.questionText.style.opacity = '1';
            this.questionText.style.transform = 'translateX(0)';
            this.questionText.style.transition = 'all 0.5s ease';
        }, 200);
        
        // Limpar feedback anterior
        this.feedbackElement.textContent = '';
        this.feedbackElement.className = 'feedback';
        
        // Habilitar botões
        this.enableButtons();
    }
    
    answerQuestion(userAnswer) {
        if (!this.isGameActive) return;
        
        const currentQuestion = this.gameQuestions[this.currentQuestionIndex];
        const isCorrect = userAnswer === currentQuestion.answer;
        
        // Desabilitar botões
        this.disableButtons();
        
        // Atualizar pontuação
        if (isCorrect) {
            this.score++;
            this.showFeedback(true, currentQuestion.explanation);
        } else {
            this.showFeedback(false, currentQuestion.explanation);
        }
        
        // Atualizar UI
        this.updateUI();
        
        // Próxima pergunta após delay
        setTimeout(() => {
            this.currentQuestionIndex++;
            this.displayCurrentQuestion();
        }, 3000);
    }
    
    showFeedback(isCorrect, explanation) {
        this.feedbackElement.textContent = explanation;
        
        if (isCorrect) {
            this.feedbackElement.className = 'feedback correct';
            this.addScoreAnimation();
        } else {
            this.feedbackElement.className = 'feedback incorrect';
        }
        
        // Animação de feedback
        this.feedbackElement.style.transform = 'scale(0.8)';
        this.feedbackElement.style.opacity = '0';
        
        setTimeout(() => {
            this.feedbackElement.style.transform = 'scale(1)';
            this.feedbackElement.style.opacity = '1';
            this.feedbackElement.style.transition = 'all 0.3s ease';
        }, 100);
    }
    
    addScoreAnimation() {
        this.scoreElement.style.transform = 'scale(1.3)';
        this.scoreElement.style.color = '#28a745';
        
        setTimeout(() => {
            this.scoreElement.style.transform = 'scale(1)';
            this.scoreElement.style.color = '#667eea';
            this.scoreElement.style.transition = 'all 0.3s ease';
        }, 300);
    }
    
    updateUI() {
        this.scoreElement.textContent = this.score;
        this.currentQuestionElement.textContent = this.currentQuestionIndex + 1;
        this.totalQuestionsElement.textContent = this.totalQuestions;
        
        // Atualizar barra de progresso
        const progress = ((this.currentQuestionIndex + 1) / this.totalQuestions) * 100;
        this.progressElement.style.width = `${progress}%`;
    }
    
    enableButtons() {
        this.trueBtn.disabled = false;
        this.falseBtn.disabled = false;
    }
    
    disableButtons() {
        this.trueBtn.disabled = true;
        this.falseBtn.disabled = true;
    }
    
    endGame() {
        this.isGameActive = false;
        
        // Mostrar tela de fim de jogo
        this.gameArea.style.display = 'none';
        this.gameOverArea.style.display = 'block';
        
        // Atualizar pontuação final
        this.finalScoreElement.textContent = this.score;
        this.finalTotalElement.textContent = this.totalQuestions;
        
        // Mostrar mensagem de performance
        this.showPerformanceMessage();
        
        // Animação da tela final
        this.gameOverArea.style.opacity = '0';
        this.gameOverArea.style.transform = 'scale(0.9)';
        
        setTimeout(() => {
            this.gameOverArea.style.opacity = '1';
            this.gameOverArea.style.transform = 'scale(1)';
            this.gameOverArea.style.transition = 'all 0.5s ease';
        }, 100);
    }
    
    showPerformanceMessage() {
        const percentage = (this.score / this.totalQuestions) * 100;
        let message = '';
        let className = '';
        
        if (percentage >= 90) {
            message = '🏆 Excelente! Você é um verdadeiro conhecedor!';
            className = 'excellent';
        } else if (percentage >= 70) {
            message = '👏 Muito bem! Você tem um bom conhecimento geral!';
            className = 'good';
        } else if (percentage >= 50) {
            message = '👍 Não foi mal! Continue estudando para melhorar!';
            className = 'average';
        } else {
            message = '📚 Que tal estudar um pouco mais? Você pode melhorar!';
            className = 'poor';
        }
        
        this.performanceMessageElement.textContent = message;
        this.performanceMessageElement.className = `performance-message ${className}`;
    }
    
    restartGame() {
        // Animação de saída
        this.gameOverArea.style.opacity = '0';
        this.gameOverArea.style.transform = 'scale(0.9)';
        
        setTimeout(() => {
            this.initializeGame();
        }, 300);
    }
}

// Inicializar o jogo quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    new TrueFalseGame();
});

// Adicionar algumas funcionalidades extras
document.addEventListener('DOMContentLoaded', () => {
    // Adicionar dicas de teclado
    const keyboardHint = document.createElement('div');
    keyboardHint.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: rgba(0, 0, 0, 0.7);
        color: white;
        padding: 10px;
        border-radius: 10px;
        font-size: 0.8rem;
        opacity: 0.7;
        z-index: 1000;
    `;
    keyboardHint.innerHTML = '💡 Dica: Use ← ou 1 para Verdadeiro, → ou 2 para Falso';
    document.body.appendChild(keyboardHint);
    
    // Esconder dica após alguns segundos
    setTimeout(() => {
        keyboardHint.style.opacity = '0';
        keyboardHint.style.transition = 'opacity 1s ease';
        setTimeout(() => keyboardHint.remove(), 1000);
    }, 5000);
});

