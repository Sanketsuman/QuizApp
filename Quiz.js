// Quiz Questions Database - HTML & CSS Basics
const questions = [
    {
        id: 1,
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language"],
        correct: 0
    },
    {
        id: 2,
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["link tag", "a tag", "href tag", "url tag"],
        correct: 1
    },
    {
        id: 3,
        question: "What does CSS stand for?",
        options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style Sheets", "Colorful Style Sheets"],
        correct: 1
    },
    {
        id: 4,
        question: "Which CSS property is used to change the text color?",
        options: ["text-color", "font-color", "color", "text-style"],
        correct: 2
    },
    {
        id: 5,
        question: "Which HTML tag is used for the largest heading?",
        options: ["h6 tag", "heading tag", "h1 tag", "head tag"],
        correct: 2
    },
    {
        id: 6,
        question: "How do you add a background color in CSS?",
        options: ["bg-color:", "background-color:", "color-background:", "bgcolor:"],
        correct: 1
    },
    {
        id: 7,
        question: "Which HTML tag is used to create an unordered list?",
        options: ["ol tag", "list tag", "ul tag", "li tag"],
        correct: 2
    },
    {
        id: 8,
        question: "What is the correct CSS syntax to make all p elements bold?",
        options: ["p {font-weight: bold;}", "p {text-style: bold;}", "p style='bold'", "p {font: bold;}"],
        correct: 0
    },
    {
        id: 9,
        question: "Which attribute is used to provide alternative text for an image?",
        options: ["title", "alt", "src", "text"],
        correct: 1
    },
    {
        id: 10,
        question: "How do you add a comment in CSS?",
        options: ["// comment", "<!-- comment -->", "/* comment */", "# comment"],
        correct: 2
    }
];

// Global Variables - Quiz State
let currentQuestion = 0;
let userAnswers = new Array(questions.length).fill(null);
let timeLeft = 30;
let timerInterval;
let score = 0;
let highScore = localStorage.getItem('quizHighScore') || 0;

// Initialize Quiz Function
function initQuiz() {
    document.getElementById('totalQ').textContent = questions.length;
    displayQuestion();
    startTimer();
}

// Display Current Question Function
function displayQuestion() {
    const question = questions[currentQuestion];
    document.getElementById('question').textContent = question.question;
    document.getElementById('currentQ').textContent = currentQuestion + 1;
    
    // Update progress bar
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
    
    // Display options
    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        if (userAnswers[currentQuestion] === index) {
            optionDiv.classList.add('selected');
        }
        optionDiv.innerHTML = `<span class="option-label">${String.fromCharCode(65 + index)}.</span> ${option}`;
        optionDiv.onclick = () => selectOption(index);
        optionsContainer.appendChild(optionDiv);
    });
    
    // Update buttons
    updateButtons();
}

// Select Option Function
function selectOption(index) {
    userAnswers[currentQuestion] = index;
    
    // Update UI
    const options = document.querySelectorAll('.option');
    options.forEach((opt, i) => {
        if (i === index) {
            opt.classList.add('selected');
        } else {
            opt.classList.remove('selected');
        }
    });
    
    // Enable next button
    document.getElementById('nextBtn').disabled = false;
}

// Start Timer Function
function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 30;
    updateTimerDisplay();
    
    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 0) {
            nextQuestion();
        }
    }, 1000);
}

// Update Timer Display Function
function updateTimerDisplay() {
    const timerElement = document.getElementById('timer');
    document.getElementById('timeLeft').textContent = timeLeft;
    
    if (timeLeft <= 10) {
        timerElement.classList.add('warning');
    } else {
        timerElement.classList.remove('warning');
    }
}

// Next Question Function
function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        displayQuestion();
        startTimer();
    } else {
        finishQuiz();
    }
}

// Previous Question Function
function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        displayQuestion();
        startTimer();
    }
}

// Update Navigation Buttons Function
function updateButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    prevBtn.disabled = currentQuestion === 0;
    nextBtn.disabled = userAnswers[currentQuestion] === null;
    
    if (currentQuestion === questions.length - 1) {
        nextBtn.textContent = 'Finish';
    } else {
        nextBtn.textContent = 'Next →';
    }
}

// Finish Quiz Function
function finishQuiz() {
    clearInterval(timerInterval);
    
    // Calculate score
    score = 0;
    userAnswers.forEach((answer, index) => {
        if (answer === questions[index].correct) {
            score += 10;
        }
    });
    
    // Update high score
    if (score > highScore) {
        highScore = score;
        localStorage.setItem('quizHighScore', highScore);
    }
    
    // Show result screen
    showResults();
}

// Show Results Function
function showResults() {
    document.getElementById('quizContainer').classList.add('hidden');
    document.getElementById('resultContainer').classList.remove('hidden');
    
    const maxScore = questions.length * 10;
    const percentage = (score / maxScore) * 100;
    
    document.getElementById('finalScore').textContent = score;
    document.getElementById('maxScore').textContent = maxScore;
    document.getElementById('percentage').textContent = percentage.toFixed(0) + '% Correct';
    document.getElementById('highScore').textContent = highScore;
    
    // Display answers grid
    const answersGrid = document.getElementById('answersGrid');
    answersGrid.innerHTML = '';
    
    questions.forEach((q, index) => {
        const answerItem = document.createElement('div');
        const isCorrect = userAnswers[index] === q.correct;
        answerItem.className = `answer-item ${isCorrect ? 'correct' : 'incorrect'}`;
        answerItem.innerHTML = `
            <div class="answer-question">Question ${index + 1}</div>
            <div class="answer-status">${isCorrect ? '✓ Correct' : '✗ Incorrect'}</div>
        `;
        answersGrid.appendChild(answerItem);
    });
}

// Restart Quiz Function
function restartQuiz() {
    currentQuestion = 0;
    userAnswers = new Array(questions.length).fill(null);
    timeLeft = 30;
    score = 0;
    
    document.getElementById('quizContainer').classList.remove('hidden');
    document.getElementById('resultContainer').classList.add('hidden');
    
    initQuiz();
}

// Start Quiz When Page Loads
window.onload = initQuiz;