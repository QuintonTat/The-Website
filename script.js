const content = document.getElementById("content");
document.addEventListener(
  "keydown",
  () => {
    content.classList.remove("hidden");
  },
  { once: true },
);
