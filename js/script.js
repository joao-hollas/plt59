const botaoMenu = document.querySelector(".menu-botao");
const menu = document.querySelector(".menu");

botaoMenu.addEventListener("click", function () {
  menu.classList.toggle("aberto");
});
