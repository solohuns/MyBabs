const gameContainer = document.querySelector(".game-container");

const questions = [
    "When did you first realize you like me?",
    "Do you see us growing together in the future?",
    "How would you describe us in your own words?"
];

let currentQuestion = 0;
let answers = [];

document.getElementById("startBtn").addEventListener("click", startGame);

function startGame() {
    showQuestion();
}

function showQuestion() {
    gameContainer.innerHTML = `
        <div class="question">
            <h2>${questions[currentQuestion]}</h2>
            <input type="text" id="answer" placeholder="Type your answer...">
            <br>
            <button class="next-btn">Next</button>
        </div>
    `;
    document.querySelector(".next-btn").addEventListener("click", nextQuestion);
}

function nextQuestion() {
    const answer = document.getElementById("answer").value;
    if (answer.trim() === "") {
        alert("Please answer the question!");
        return;
    }
    answers.push(answer);
    currentQuestion++;
    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    gameContainer.innerHTML = `
        <div class="result">
            <h2>Congratulations Kelebogile! 💖</h2>
            <p>Thanks for playing, here’s our special picture together:</p>
            <div class="image-container">
                <img src="assets/images/Us.jpg" alt="Us together" class="result-img">
            </div>
        </div>
    `;
    createHearts();
    const img = document.querySelector(".result-img");
    img.classList.add("animate-img");
}

// Floating hearts animation
function createHearts() {
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement("div");
        heart.className = "heart";
        heart.textContent = "💖";
        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.animationDuration = (2 + Math.random() * 2) + "s";
        heart.style.fontSize = (16 + Math.random() * 20) + "px";
        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 8000);
    }
}

