const startButton = document.querySelector("#startButton");

startButton?.addEventListener("click", () => {
  document.querySelector("#comienzo")?.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
  });
});
