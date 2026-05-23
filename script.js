const questions = [

    {
        question: "Which language is used for web styling?",
        answers: [
            { text: "HTML", correct: false },
            { text: "CSS", correct: true },
            { text: "Python", correct: false },
            { text: "Java", correct: false }
        ]
    },

    {
        question: "Which company developed JavaScript?",
        answers: [
            { text: "Microsoft", correct: false },
            { text: "Google", correct: false },
            { text: "Netscape", correct: true },
            { text: "Oracle", correct: false }
        ]
    },

    {
        question: "Which tag is used for inserting JavaScript in HTML?",
        answers: [
            { text: "<js>", correct: false },
            { text: "<script>", correct: true },
            { text: "<javascript>", correct: false },
            { text: "<code>", correct: false }
        ]
    },

    {
        question: "Which property changes text color in CSS?",
        answers: [
            { text: "font-color", correct: false },
            { text: "text-color", correct: false },
            { text: "color", correct: true },
            { text: "background-color", correct: false }
        ]
    }

];

const questionElement = document.getElementById("question");

const answerButtons = document.getElementById("answer-buttons");

const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;

let score = 0;

/* Start Quiz */

function startQuiz(){

    currentQuestionIndex = 0;

    score = 0;

    nextButton.innerHTML = "Next";

    showQuestion();

}

/* Show Question */

function showQuestion(){

    resetState();

    let currentQuestion = questions[currentQuestionIndex];

    let questionNo = currentQuestionIndex + 1;

    questionElement.innerHTML =
        questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {

        const button = document.createElement("button");

        button.innerHTML = answer.text;

        button.classList.add("btn");

        answerButtons.appendChild(button);

        if(answer.correct){

            button.dataset.correct = answer.correct;

        }

        button.addEventListener("click", selectAnswer);

    });

}

/* Reset */

function resetState(){

    nextButton.style.display = "none";

    while(answerButtons.firstChild){

        answerButtons.removeChild(answerButtons.firstChild);

    }

}

/* Select Answer */

function selectAnswer(e){

    const selectedBtn = e.target;

    const isCorrect =
        selectedBtn.dataset.correct === "true";

    if(isCorrect){

        selectedBtn.classList.add("correct");

        score++;

    }

    else{

        selectedBtn.classList.add("wrong");

    }

    Array.from(answerButtons.children).forEach(button => {

        if(button.dataset.correct === "true"){

            button.classList.add("correct");

        }

        button.disabled = true;

    });

    nextButton.style.display = "block";

}

/* Show Score */

function showScore(){

    resetState();

    questionElement.innerHTML =
        `You scored ${score} out of ${questions.length}!`;

    nextButton.innerHTML = "Play Again";

    nextButton.style.display = "block";

}

/* Next Button */

function handleNextButton(){

    currentQuestionIndex++;

    if(currentQuestionIndex < questions.length){

        showQuestion();

    }

    else{

        showScore();

    }

}

nextButton.addEventListener("click", () => {

    if(currentQuestionIndex < questions.length){

        handleNextButton();

    }

    else{

        startQuiz();

    }

});

startQuiz();