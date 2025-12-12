function gradeQuiz(event) {
    event.preventDefault();

    // Selected Answers
    const selectedAnswers = [
        document.querySelector("input[name='q1']:checked"),
        document.querySelector("input[name='q2']:checked"),
        document.querySelector("input[name='q3']:checked"),
        document.querySelector("input[name='q4']:checked"),
        document.querySelector("input[name='q5']:checked")
    ]

    // Question Elements
    const question1 = document.querySelector("#question1");
    const question2 = document.querySelector("#question2");
    const question3 = document.querySelector("#question3");
    const question4 = document.querySelector("#question4");
    const question5 = document.querySelector("#question5");

    // Correct Answers (Actual Inputs)
    const correctAnswers = [
        question1.querySelector("li[data-correct='true'] input"),
        question2.querySelector("li[data-correct='true'] input"),
        question3.querySelector("li[data-correct='true'] input"),
        question4.querySelector("li[data-correct='true'] input"),
        question5.querySelector("li[data-correct='true'] input")
    ]

    let score = 0;

    selectedAnswers.forEach((answer, index) => {
        if (answer && answer.value === correctAnswers[index].value) {
            score++;
            // CONSOLE TESTING
            console.log(`${answer.value} is correct. Your score is ${score}`)
        } else {
            // CONSOLE TESTING
            console.log(`${answer.value} is incorrect. Your score is ${score}`);
        }
    })
    
    // CALCULATING THE FINAL SCORE
    const examFinalScore = (score/correctAnswers.length) * 100;
    localStorage.setItem("finalScore", examFinalScore);
    console.log(`Final Score: ${examFinalScore}%`);
    window.location.href = "results.html"
}

document.querySelector("form").addEventListener("submit", gradeQuiz)