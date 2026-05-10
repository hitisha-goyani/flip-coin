const coin = document.getElementById("coin");
const flipBtn = document.getElementById("flipBtn");
const result = document.getElementById("result");

const front = document.querySelector(".front");
const back = document.querySelector(".back");

let rotation = 0;

// SOUND

const coinSound = new Audio("coin.mp3");

// FLIP COIN

flipBtn.addEventListener("click", () => {

  // PLAY SOUND

  coinSound.currentTime = 0;
  coinSound.play();

  const random = Math.random() < 0.5 ? "Heads" : "Tails";

  rotation += 1800;

  if(random === "Heads"){
    coin.style.transform = `rotateY(${rotation}deg)`;
  }else{
    coin.style.transform = `rotateY(${rotation + 180}deg)`;
  }

  coin.style.transition = "transform 2s ease";

  setTimeout(() => {
    result.innerText = random;
  }, 1800);

});

// COIN COLOR THEMES

const themeButtons = document.querySelectorAll(".theme-switcher button");

themeButtons.forEach(button => {

  button.addEventListener("click", () => {

    const theme = button.dataset.theme;

    // GOLD

    if(theme === "gold"){

      front.style.background =
      "linear-gradient(135deg,#ffd700,#f59e0b)";

      back.style.background =
      "linear-gradient(135deg,#c0c0c0,#6b7280)";

    }

    // BLUE

    if(theme === "blue"){

      front.style.background =
      "linear-gradient(135deg,#60a5fa,#2563eb)";

      back.style.background =
      "linear-gradient(135deg,#1e3a8a,#0f172a)";

    }

    // PURPLE

    if(theme === "purple"){

      front.style.background =
      "linear-gradient(135deg,#c084fc,#9333ea)";

      back.style.background =
      "linear-gradient(135deg,#581c87,#2e1065)";

    }

    // GREEN

    if(theme === "green"){

      front.style.background =
      "linear-gradient(135deg,#4ade80,#16a34a)";

      back.style.background =
      "linear-gradient(135deg,#166534,#052e16)";

    }

  });

});



flipBtn.addEventListener("click", () => {

  // PLAY SOUND

  coinSound.currentTime = 0;
  coinSound.play();

  const random = Math.random() < 0.5 ? "Heads" : "Tails";

  // RANDOM FLIP ROTATION

  const extraSpins = Math.floor(Math.random() * 4) + 4;

  rotation += extraSpins * 360;

  // FLIP

  if(random === "Heads"){
    coin.style.transform =
    `rotateY(${rotation}deg)`;
  }else{
    coin.style.transform =
    `rotateY(${rotation + 180}deg)`;
  }

  // REALISTIC ANIMATION

  coin.style.transition =
  "transform 3s cubic-bezier(0.17,0.67,0.35,1.25)";

  // RESULT

  setTimeout(() => {

    result.innerText = random;

    // SPEAK RESULT

    const speech = new SpeechSynthesisUtterance(random);

    speech.pitch = 1;
    speech.rate = 0.9;
    speech.volume = 1;

    window.speechSynthesis.speak(speech);

    // CHARACTER EFFECT

    result.style.transform = "scale(1.3)";

    setTimeout(() => {
      result.style.transform = "scale(1)";
    }, 300);

  }, 2800);

});

const burstContainer =
document.getElementById("burstContainer");

flipBtn.addEventListener("click", () => {

  // PLAY SOUND

  coinSound.currentTime = 0;
  coinSound.play();

  const random =
  Math.random() < 0.5 ? "Heads" : "Tails";

  // RANDOM SPIN

  const extraSpins =
  Math.floor(Math.random() * 4) + 4;

  rotation += extraSpins * 360;

  // FLIP

  if(random === "Heads"){

    coin.style.transform =
    `rotateY(${rotation}deg)`;

  }else{

    coin.style.transform =
    `rotateY(${rotation + 180}deg)`;

  }

  // REALISTIC ANIMATION

  coin.style.transition =
  "transform 3s cubic-bezier(0.17,0.67,0.35,1.25)";

  // AFTER FLIP

  setTimeout(() => {

    result.innerText = random;

    // SPEAK RESULT

    const speech =
    new SpeechSynthesisUtterance(random);

    speech.pitch = 1;
    speech.rate = 0.9;
    speech.volume = 1;

    window.speechSynthesis.speak(speech);

    // RESULT BOUNCE

    result.style.transform = "scale(1.3)";

    setTimeout(() => {
      result.style.transform = "scale(1)";
    }, 300);

    // FIRECRACKER EFFECT

    createBurst();

  }, 2800);

});

// BURST FUNCTION

function createBurst(){

  const colors = [
    "#ff0000",
    "#ffd700",
    "#00ffcc",
    "#00aaff",
    "#ff00ff",
    "#ffffff"
  ];

  for(let i = 0; i < 80; i++){

    const particle =
    document.createElement("div");

    particle.classList.add("particle");

    particle.style.background =
    colors[Math.floor(Math.random()*colors.length)];

    particle.style.left = "50%";
    particle.style.top = "50%";

    particle.style.setProperty(
      "--x",
      `${(Math.random()-0.5)*700}px`
    );

    particle.style.setProperty(
      "--y",
      `${(Math.random()-0.5)*700}px`
    );

    burstContainer.appendChild(particle);

    setTimeout(() => {
      particle.remove();
    }, 1000);

  }

}