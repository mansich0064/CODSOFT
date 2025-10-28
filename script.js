function toggleProject(element) {
  const card = element.parentElement;
  card.classList.toggle("active");
}

function hideProject(button) {
  const card = button.closest(".project-card");
  card.classList.remove("active");
}
