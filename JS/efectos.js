// Efectos simples al cargar
document.addEventListener("DOMContentLoaded", () => {
  const botones = document.querySelectorAll(".btn-disciplina");
  botones.forEach(btn => {
    btn.style.opacity = 0;
    setTimeout(() => {
      btn.style.transition = "opacity 1s ease";
      btn.style.opacity = 1;
    }, 300);
  });
});
