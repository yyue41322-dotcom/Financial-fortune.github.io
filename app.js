import { questions, results } from './data.js';

let currentQuestionIndex = 0;
let totalScore = 0;

const screenHome = document.getElementById('screen-home');
const screenQuiz = document.getElementById('screen-quiz');
const screenResult = document.getElementById('screen-result');
const progressBar = document.getElementById('progress-bar');
const questionCounter = document.getElementById('question-counter');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');

function switchScreen(hideScreen, showScreen) {
    hideScreen.classList.remove('active');
    setTimeout(() => {
        showScreen.classList.add('active');
    }, 50);
}

function init() {
    lucide.createIcons();
    document.getElementById('btn-start').addEventListener('click', startQuiz);
    document.getElementById('btn-restart').addEventListener('click', restartQuiz);
    document.getElementById('btn-share').addEventListener('click', () => {
        alert('请使用手机截屏功能保存结果，分享给朋友吧！');
    });
}

function startQuiz() {
    currentQuestionIndex = 0;
    totalScore = 0;
    switchScreen(screenHome, screenQuiz);
    renderQuestion();
}

function renderQuestion() {
    const q = questions[currentQuestionIndex];
    questionCounter.textContent = `第 ${currentQuestionIndex + 1} / ${questions.length} 题`;
    questionText.textContent = q.q;
    
    const progressPercent = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = `${progressPercent}%`;

    optionsContainer.innerHTML = '';
    
    q.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        
        const letter = String.fromCharCode(65 + index);
        btn.innerHTML = `
            <span class="w-8 h-8 rounded-full bg-red-100 text-red-500 flex items-center justify-center font-bold mr-4 shrink-0">${letter}</span>
            <span>${opt.text}</span>
        `;
        
        btn.addEventListener('click', () => handleAnswer(opt.score));
        optionsContainer.appendChild(btn);
    });
}

function handleAnswer(score) {
    totalScore += score;
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        renderQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    progressBar.style.width = '100%';
    
    let result = results[results.length - 1];
    for (let r of results) {
        if (totalScore >= r.min) {
            result = r;
            break;
        }
    }
    
    document.getElementById('result-title').textContent = result.title;
    document.getElementById('result-desc').textContent = result.desc;
    
    setTimeout(() => {
        switchScreen(screenQuiz, screenResult);
    }, 300);
}

function restartQuiz() {
    switchScreen(screenResult, screenHome);
}

document.addEventListener('DOMContentLoaded', init);
