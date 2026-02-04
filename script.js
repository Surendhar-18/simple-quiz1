const quiz = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        answer: 0
    },
    {
        question: "Which language styles web pages?",
        options: ["HTML", "CSS", "JavaScript", "Python"],
        answer: 1
    },
    {
        question: "Which language adds interactivity?",
        options: ["HTML", "CSS", "JavaScript", "Java"],
        answer: 2
    }
];
let currentIndex = 0;
let score = 0;

const questionText = document.getElementById("question-text");
const questionNumber = document.getElementById("question-number");
const optionButtons = document.querySelectorAll(".option");
const nextBtn = document.getElementById("next-btn");
const result = document.getElementById("result");
const restartBtn = document.getElementById("restart-btn");

function loadQuestion() {
    const currentQuestion = quiz[currentIndex];

    questionNumber.textContent = `Question ${currentIndex + 1}`;
    questionText.textContent = currentQuestion.question;

    optionButtons.forEach((btn, index) => {
        btn.textContent = currentQuestion.options[index];
        btn.style.backgroundColor = "#3498db";
        btn.disabled = false;
    });

    nextBtn.disabled = true;
}
function checkAnswer(selected) {
    const correct = quiz[currentIndex].answer;

    if (selected === correct) {
        score++;
        optionButtons[selected].style.backgroundColor = "green";
    } else {
        optionButtons[selected].style.backgroundColor = "red";
        optionButtons[correct].style.backgroundColor = "green";
    }

    optionButtons.forEach(btn => btn.disabled = true);
    nextBtn.disabled = false;
}
function nextQuestion() {
    currentIndex++;

    if (currentIndex < quiz.length) {
        loadQuestion();
    } else {
        showResult();
    }
}
function showResult() {
    questionText.textContent = "Quiz Completed!";
    questionNumber.textContent = "";
    document.querySelector(".options").style.display = "none";
    nextBtn.style.display = "none";

    result.textContent = `Your Score: ${score} / ${quiz.length}`;
    restartBtn.style.display = "block";
}
function restartQuiz() {
    currentIndex = 0;
    score = 0;

    document.querySelector(".options").style.display = "block";
    nextBtn.style.display = "block";
    restartBtn.style.display = "none";
    result.textContent = "";

    loadQuestion();
}
loadQuestion();

