document.addEventListener("keydown", (event) => {
  // Не перехватываем комбинации клавиш
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
    return;
  }

  // Не перехватываем ввод текста
  if (
    event.target.matches("input, textarea, select") ||
    event.target.isContentEditable
  ) {
    return;
  }

  const navigation = document.querySelector("[data-keyboard-navigation]");

  if (!navigation) return;

  if (event.key === "ArrowLeft") {
    const url = navigation.dataset.prevUrl;
    if (url) window.location.assign(url);
  }

  if (event.key === "ArrowRight") {
    const url = navigation.dataset.nextUrl;
    if (url) window.location.assign(url);
  }
});
