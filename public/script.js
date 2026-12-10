const content = document.getElementById("content");

document.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    content.classList.remove("hidden");
  }
});

