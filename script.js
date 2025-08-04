// Dark Mode Toggle
document.getElementById('toggle-dark').addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

// Typing Effect
const textEl = document.getElementById("typed-text");
const phrases = ["Front-End Developer", "JavaScript Enthusiast", "Problem Solver"];
let i = 0, j = 0, isDeleting = false;

function typeLoop() {
  const current = phrases[i];
  if (!isDeleting) {
    textEl.textContent = current.slice(0, ++j);
    if (j === current.length) {
      isDeleting = true;
      setTimeout(typeLoop, 1500);
      return;
    }
  } else {
    textEl.textContent = current.slice(0, --j);
    if (j === 0) {
      isDeleting = false;
      i = (i + 1) % phrases.length;
    }
  }
  setTimeout(typeLoop, isDeleting ? 60 : 100);
}

typeLoop();
