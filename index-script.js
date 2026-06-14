const goToMenu = () => {
  window.location.href = "menu.html";
};

document.querySelector(".stage")?.addEventListener("click", (event) => {
  if (event.target.closest(".food-icon")) {
    return;
  }

  goToMenu();
});

document.querySelectorAll(".food-icon").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    window.location.href = button.dataset.target || "menu.html";
  });
});
