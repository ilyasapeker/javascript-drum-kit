document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".drum");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => playSound(btn));
  });

  window.addEventListener("keydown", e => {
    const button = document.querySelector(`.drum[data-key="${e.keyCode}"]`);
    if (button) playSound(button);
  });

  function playSound(button) {
    const soundFile = button.getAttribute("data-sound");
    const audio = new Audio(`sounds/${soundFile}`);
    audio.currentTime = 0;
    audio.play();
    animateButton(button);
  }

  function animateButton(button) {
    button.classList.add("playing");
    setTimeout(() => button.classList.remove("playing"), 150);
  }
});
