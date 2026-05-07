const logos = [
  {
    name: "Los Angeles Lakers",
    image: "img/lakers.png"
  },
  {
    name: "New York Yankees",
    image: "img/yankees.png"
  },
  {
    name: "Dallas Cowboys",
    image: "img/cowboys.png"
  },
  {
    name: "Chicago Bulls",
    image: "img/bulls.png"
  },
  {
    name: "Golden State Warriors",
    image: "img/warriors.webp"
  }
];



let currentLogo = {};
let score = 0;

const logoImage = document.getElementById("logo-image");
const guessInput = document.getElementById("guess-input");
const submitBtn = document.getElementById("submit-btn");
const revealBtn = document.getElementById("reveal-btn");
const nextBtn = document.getElementById("next-btn");
const message = document.getElementById("message");
const scoreDisplay = document.getElementById("score");



function loadRandomLogo() {
  message.textContent = "";
  guessInput.value = "";

  // Reset zoom
  logoImage.style.transform = "scale(2.5)";

  const randomIndex = Math.floor(Math.random() * logos.length);
  currentLogo = logos[randomIndex];

  logoImage.src = currentLogo.image;
}



function checkGuess() {
  const userGuess = guessInput.value.trim().toLowerCase();
  const correctAnswer = currentLogo.name.toLowerCase();

  if (userGuess === "") return;

  if (userGuess === correctAnswer) {
    message.textContent = "✅ Correct!";
    message.className = "message correct";

    score++;
    scoreDisplay.textContent = score;

    
    logoImage.style.transform = "scale(1)";
  } else {
    message.textContent = "❌ Wrong guess!";
    message.className = "message wrong";
  }
}



function revealAnswer() {
  message.textContent = `Answer: ${currentLogo.name}`;
  message.className = "message";

  logoImage.style.transform = "scale(1)";
}



submitBtn.addEventListener("click", checkGuess);

revealBtn.addEventListener("click", revealAnswer);

nextBtn.addEventListener("click", loadRandomLogo);

guessInput.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    checkGuess();
  }
});



loadRandomLogo();