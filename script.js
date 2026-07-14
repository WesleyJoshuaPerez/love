const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const buttons = document.querySelector(".buttons");

const loveImg = document.getElementById("loveImg");
const mwaImg = document.getElementById("mwaImg");
const message = document.getElementById("message");

// Move NO button inside the button container
function moveButton() {
  const maxX = buttons.clientWidth - noBtn.offsetWidth;
  const maxY = buttons.clientHeight - noBtn.offsetHeight;

  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";
}

// Desktop
noBtn.addEventListener("mouseenter", moveButton);

// Mobile
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  moveButton();
});

// If they somehow click NO
noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  moveButton();
});

// YES Button
yesBtn.addEventListener("click", () => {
  // Hide the question and buttons
  document.querySelector("h2").style.display = "none";
  buttons.style.display = "none";

  // Change images
  loveImg.style.display = "none";
  mwaImg.style.display = "block";

  // Sweet message
  message.innerHTML =
    "🥰 YAY!! I can't wait for our date! ❤️<br>I love you so much! 💕";

  // Hearts animation
  createHearts();
});

// Heart animation
function createHearts() {
  for (let i = 0; i < 120; i++) {
    setTimeout(() => {
      const heart = document.createElement("div");

      heart.className = "heart";
      heart.innerHTML = "❤️";

      heart.style.left = Math.random() * window.innerWidth + "px";
      heart.style.top = window.innerHeight + "px";

      heart.style.fontSize = 18 + Math.random() * 30 + "px";

      heart.style.animationDuration = 2 + Math.random() * 3 + "s";

      document.body.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 5000);
    }, i * 40);
  }
}
