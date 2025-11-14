let brainXP = 0;          // Persistent Brain XP across tries
let currentQuestion = 0;
let chosenQuiz = "";
// --- Questions ---
const multipleQuestions = [
    { question: "Which is a JS data type?", options: ["unsigned int", "boolean", "int"], answer: "boolean" },
    { question: "Which keyword declares a modern JS variable?", options: ["var", "let", "if"], answer: "let" },
    { question: "Which array method returns a new array?", options: ["push", "pop", "slice"], answer: "slice" },
    { question: "What does 'typeof' return?", options: ["type", "string", "number"], answer: "string" },
    { question: "Which is falsy in JS?", options: ["0", "1", "2"], answer: "0" }
];
const identificationQuestions = [
    { question: "What is 2 + '2' in JS?", answer: "22" },
    { question: "What does '===' mean in JS?", answer: "strict equality" },
    { question: "Which keyword prevents variable reassignment?", answer: "const" },
    { question: "What function converts a string to a number?", answer: "number" },
    { question: "What symbol is used for comments?", answer: "//" }
];
// --- Feedback messages ---
const successMsgs = ["🎯 Bulls eye!!", "💯 You got it!", "🚀 Brain XP +10!"];
const failMsgs = ["😅 Oopsie, Wrongy!", "🤔 Try again!", "💥 Not quite!"];
// --- Choose quiz type ---
function chooseQuiz(type) {
    chosenQuiz = type;
    currentQuestion = 0;

    // Hide type selection
    document.getElementById("type-question").style.display = "none";
    const typeButtons = document.querySelectorAll("#type-question + button, #type-question + button + button");
    typeButtons.forEach(btn => btn.style.display = "none");

    showQuestion();
}

// --- Show current question ---
function showQuestion() {
    const q = chosenQuiz === "multiple" ? multipleQuestions[currentQuestion] : identificationQuestions[currentQuestion];

    // Clear screen except H1 and question
    document.getElementById("answer-buttons").innerHTML = "";
    document.getElementById("answer-input").style.display = "none";
    document.getElementById("submit-btn").style.display = "none";
    document.getElementById("feedback").textContent = "";

    document.getElementById("question").textContent = q.question;

    if (chosenQuiz === "multiple") {
        // Multiple choice buttons vertically with gaps
        q.options.forEach(opt => {
            const btn = document.createElement("button");
            btn.textContent = opt;
            btn.style.display = "block";
            btn.style.margin = "5px 0";
            btn.onclick = () => checkAnswer(opt);
            document.getElementById("answer-buttons").appendChild(btn);
        });
    } else {
        // Identification input
        document.getElementById("answer-input").style.display = "inline";
        document.getElementById("submit-btn").style.display = "inline";
        document.getElementById("answer-input").value = "";
    }

    // Update score display
    document.getElementById("score").textContent = `Brain XP: ${brainXP}`;
}

// --- Check answer ---
function checkAnswer(selected) {
    const q = multipleQuestions[currentQuestion];
    handleAnswer(selected.toLowerCase() === q.answer.toLowerCase());
}

function submitAnswer() {
    const userInput = document.getElementById("answer-input").value.trim();
    const q = identificationQuestions[currentQuestion];
    handleAnswer(userInput.toLowerCase() === q.answer.toLowerCase());
}

// --- Handle feedback & next ---
function handleAnswer(isCorrect) {
    const feedback = document.getElementById("feedback");

    if (isCorrect) {
        brainXP += 10;
        feedback.style.color = "green";
        feedback.textContent = `${successMsgs[Math.floor(Math.random() * successMsgs.length)]}`;
    } else {
        feedback.style.color = "red";
        feedback.textContent = `${failMsgs[Math.floor(Math.random() * failMsgs.length)]}`;
    }

    document.getElementById("score").textContent = `Brain XP: ${brainXP}`;

    // Next question after 1s
    setTimeout(() => {
        currentQuestion++;
        const totalQuestions = 5;
        if (currentQuestion < totalQuestions) {
            showQuestion();
        } else {
            // Quiz complete
            document.getElementById("question").textContent = "🎓 Congrats! Quiz Complete!";
            document.getElementById("answer-buttons").innerHTML = "";
            document.getElementById("answer-input").style.display = "none";
            document.getElementById("submit-btn").style.display = "none";
            feedback.textContent = ` Final Brain XP: ${brainXP} 💡`;

            // --- Back to Menu button ---
            const backBtn = document.createElement("button");
            backBtn.textContent = "🔄 Back to Main";
            backBtn.style.display = "block";
            backBtn.style.marginTop = "10px";
            backBtn.onclick = resetMenu;
            document.getElementById("answer-buttons").appendChild(backBtn);
        }
    }, 1000);
}

// --- Reset to menu (keep Brain XP) ---
function resetMenu() {
    currentQuestion = 0;
    chosenQuiz = "";

    // Clear feedback and question
    document.getElementById("feedback").textContent = "";
    document.getElementById("question").textContent = "";
    document.getElementById("score").textContent = `Brain XP: ${brainXP}`;

    // Remove Back to Menu button
    document.getElementById("answer-buttons").innerHTML = "";

    // Show quiz type selection again
    const typeQuestion = document.getElementById("type-question");
    typeQuestion.style.display = "block";
    const typeButtons = document.querySelectorAll("#type-question + button, #type-question + button + button");
    typeButtons.forEach(btn => btn.style.display = "inline-block");
}
