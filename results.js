const score = Number(localStorage.getItem("finalScore"));

if (score === 100) {
    document.getElementById("finalScore").textContent = `Your final score is ${score}%! Great job on the test!`
    document.getElementById("tryAgain").textContent = "Return to Menu";
} else if (score > 80){
    document.getElementById("finalScore").textContent = `Your final score is ${score}. Try again until you get 100%!`
} else {
    document.getElementById("finalScore").textContent =
        `Your final score is ${score}. Try again until you get 100%!`;
}