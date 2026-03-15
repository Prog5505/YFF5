// 1. Variabler og knapper
let score = 0;
const scoreDisplay = document.getElementById("score");
const clickBtn = document.getElementById("clickBtn");
const endGameBtn = document.getElementById("endGameBtn");
const highscoreList = document.getElementById("highscoreList");


// 2. JSON-funksjoner (lagring og henting)
function loadHighscores() {
    let data = localStorage.getItem("highscores");
    if (!data) return [];  // tom liste første gang
    return JSON.parse(data);
}

function saveHighscores(list) {
    localStorage.setItem("highscores", JSON.stringify(list));
}


// 3. Vise highscore-listen
function displayHighscores() {
    const highscores = loadHighscores();
    highscoreList.innerHTML = "";
    highscores.forEach(entry => {
        let li = document.createElement("li");
        li.textContent = `${entry.name}: ${entry.score}`;
        highscoreList.appendChild(li);
    });
}


// 4. Spill-logikk (klikk gir poeng)
clickBtn.addEventListener("click", () => {
    score++;
    scoreDisplay.textContent = score;
});


// 5. Game Over + highscore-sjekk
endGameBtn.addEventListener("click", () => {
    const highscores = loadHighscores();

    // Sjekk om scoren er høy nok
    if (highscores.length < 10 || score > highscores[highscores.length - 1].score) {
        let name = prompt("Ny highscore! Skriv inn navnet ditt:");
        if (name) {
            highscores.push({ name: name, score: score });

            // Sorter fra høyest til lavest
            highscores.sort((a, b) => b.score - a.score);

            // Behold kun topp 10
            saveHighscores(highscores.slice(0, 10));
        }
    } else {
        alert("Game Over! Ingen ny highscore.");
    }

    // Reset spill
    score = 0;
    scoreDisplay.textContent = score;
    displayHighscores();
});


// 6. Vis highscore ved start
displayHighscores();