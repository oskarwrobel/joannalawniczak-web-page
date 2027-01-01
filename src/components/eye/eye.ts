import "./eye.css";

export function eye() {
  let timeIn: ReturnType<typeof setTimeout>;
  let timeOut: ReturnType<typeof setTimeout>;
  const found = document.querySelector<HTMLElement>(".eye");

  if (!found) {
    return;
  }

  // Function declarations below are hoisted, so they would lose the narrowing above.
  const element: HTMLElement = found;

  element.addEventListener("mouseenter", closeEye);
  element.addEventListener("mouseleave", openEye);
  openEye();

  function openEye() {
    element.classList.remove("eye-closed");
    startBlinking();
  }

  function closeEye() {
    stopBlinking();
    element.classList.add("eye-closed");
  }

  function startBlinking(duration = 250, delay = random(5000, 10000)) {
    timeIn = setTimeout(() => {
      closeEye();
      timeOut = setTimeout(openEye, duration);
    }, delay);
  }

  function stopBlinking() {
    clearInterval(timeIn);
    clearInterval(timeOut);
  }
}

function random(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
