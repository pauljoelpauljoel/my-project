// Questions are loaded from questions.js

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');
const restartBtn = document.getElementById('restart-btn');
const questionText = document.getElementById('question-text');
const optionsGrid = document.getElementById('options-grid');
const questionCountSpan = document.getElementById('question-count');
const resultMessage = document.getElementById('result-message');
const paletteGrid = document.getElementById('palette-grid');

// Inputs
const nameInput = document.getElementById('student-name');
const regInput = document.getElementById('student-reg');

// Game State
let currentQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = new Array(30).fill(null);
let score = 0;

const STORAGE_KEY = 'quiz_exam_state';

// Check Protocol on Load & Restore State
window.addEventListener('load', () => {
    if (window.location.protocol === 'file:') {
        alert("⚠️ WARNING ⚠️\n\nYou are opening this file directly (file://).\nResults will NOT be saved.\n\nPlease run the server ('node server.js') and open 'http://localhost:3000'.");
        document.body.innerHTML = "<h1 style='color:white;text-align:center;padding:50px'>⚠️ STOP ⚠️<br>Please run via Server (node server.js)<br>to ensure results are saved.</h1>";
        return;
    }

    // Attempt to restore state
    if (localStorage.getItem(STORAGE_KEY)) {
        loadState();
    }
});

// Fisher-Yates Shuffle Algorithm
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Save State to LocalStorage
function saveState() {
    const state = {
        currentQuestions,
        currentQuestionIndex,
        userAnswers,
        name: nameInput.value,
        regNo: regInput.value
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// Load State from LocalStorage
function loadState() {
    try {
        const state = JSON.parse(localStorage.getItem(STORAGE_KEY));
        if (!state) return;

        // Restore variables
        currentQuestions = state.currentQuestions;
        currentQuestionIndex = state.currentQuestionIndex;
        userAnswers = state.userAnswers;
        nameInput.value = state.name || "";
        regInput.value = state.regNo || "";

        // Update UI to Exam Mode directly
        startScreen.classList.add('hide');
        resultScreen.classList.add('hide');
        quizScreen.classList.remove('hide');

        generatePalette();

        // Restore Palette Colors
        userAnswers.forEach((ans, index) => {
            if (ans !== null) {
                updatePalette(index);
            }
        });

        showQuestion();
        console.log("Session restored locally.");
    } catch (e) {
        console.error("Failed to load state", e);
        localStorage.removeItem(STORAGE_KEY);
    }
}

// Initialize Game
function startGame() {
    const name = nameInput.value.trim();
    const regNo = regInput.value.trim();

    if (!name || !regNo) {
        alert("Please enter your Full Name and Register Number to start.");
        return;
    }

    // Reset State
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = new Array(30).fill(null);

    // Randomize Questions
    currentQuestions = shuffle([...questionsData]);

    // Each question's options must be shuffled once and stored 
    currentQuestions.forEach(q => {
        q.shuffledOptions = shuffle([...q.options]);
    });

    // Save Initial State
    saveState();

    // Generate Palette
    generatePalette();

    // Update UI
    startScreen.classList.add('hide');
    resultScreen.classList.add('hide');
    quizScreen.classList.remove('hide');

    showQuestion();
}

function generatePalette() {
    paletteGrid.innerHTML = '';
    for (let i = 0; i < currentQuestions.length; i++) {
        const box = document.createElement('div');
        box.classList.add('palette-box');
        box.textContent = i + 1;
        box.id = `palette-${i}`;
        // Add Click Event for Navigation
        box.addEventListener('click', () => {
            currentQuestionIndex = i;
            saveState(); // Save current position
            showQuestion();
        });
        paletteGrid.appendChild(box);
    }
}

function updatePalette(index) {
    const box = document.getElementById(`palette-${index}`);
    if (box) {
        box.classList.add('answered');
    }
}

// Display Question
function showQuestion() {
    resetState();
    const currentQuestion = currentQuestions[currentQuestionIndex];

    questionCountSpan.textContent = `Question ${currentQuestionIndex + 1}/${currentQuestions.length}`;
    questionText.innerHTML = currentQuestion.question;

    const options = currentQuestion.shuffledOptions;

    options.forEach(option => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('option-btn');
        button.dataset.val = option;

        // Restore previous selection if exists
        const savedAnswer = userAnswers[currentQuestionIndex];
        if (savedAnswer && savedAnswer.selectedOption === option) {
            button.classList.add('selected');
        }

        button.addEventListener('click', (e) => selectAnswer(e, option, currentQuestion.answer));
        optionsGrid.appendChild(button);
    });

    // Button Logic
    if (currentQuestionIndex === 0) {
        prevBtn.style.visibility = 'hidden';
    } else {
        prevBtn.style.visibility = 'visible';
    }

    if (currentQuestionIndex === currentQuestions.length - 1) {
        nextBtn.textContent = "Submit Exam";
    } else {
        nextBtn.textContent = "Next Question";
    }

    // Navigation is always allowed
    nextBtn.disabled = false;
}

function resetState() {
    while (optionsGrid.firstChild) {
        optionsGrid.removeChild(optionsGrid.firstChild);
    }
}

function selectAnswer(e, selectedOption, correctOption) {
    // 1. Visual Feedback
    Array.from(optionsGrid.children).forEach(btn => btn.classList.remove('selected'));
    e.target.classList.add('selected');

    // 2. Record Answer
    userAnswers[currentQuestionIndex] = {
        selectedOption: selectedOption,
        isCorrect: (selectedOption === correctOption)
    };

    // 3. Update Palette & Save
    updatePalette(currentQuestionIndex);
    saveState();
}

function handleNextButton() {
    if (currentQuestionIndex < currentQuestions.length - 1) {
        currentQuestionIndex++;
        saveState(); // Save position
        showQuestion();
    } else {
        // Submit Logic check
        attemptSubmit();
    }
}

function handlePrevButton() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        saveState(); // Save position
        showQuestion();
    }
}

function attemptSubmit() {
    // Check for unanswered questions
    const unansweredCount = userAnswers.filter(ans => ans === null).length;

    if (unansweredCount > 0) {
        alert(`You have ${unansweredCount} unanswered questions. Please answer all questions before submitting.`);
        return;
    }

    submitExam();
}

function submitExam() {
    // Calculate Final Score
    score = userAnswers.filter(ans => ans && ans.isCorrect === true).length;

    quizScreen.classList.add('hide');
    resultScreen.classList.remove('hide');
    resultScreen.classList.add('fade-in');

    resultMessage.textContent = "Processing results...";
    restartBtn.style.display = 'none';

    // Send data to server
    const data = {
        name: nameInput.value.trim(),
        regNo: regInput.value.trim(),
        score: score,
        total: currentQuestions.length
    };

    fetch('/submit-score', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    })
        .then(response => response.json())
        .then(data => {
            console.log('Success:', data);
            resultMessage.innerHTML = "Thank you! Your exam has been submitted successfully.<br>You may now close this window.";
            // Clear State on Success
            localStorage.removeItem(STORAGE_KEY);
        })
        .catch((error) => {
            console.error('Error:', error);
            resultMessage.innerHTML = "Exam completed.<br><span style='color:red; font-size:0.9rem'>Note: Server not reachable. Results might not be saved if server is offline.</span>";
            // Do NOT clear state on error so they can try again if they refresh
        });
}

// Event Listeners
startBtn.addEventListener('click', startGame);
nextBtn.addEventListener('click', handleNextButton);
prevBtn.addEventListener('click', handlePrevButton);
