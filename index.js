const buttons = document.querySelectorAll(".btn");
const display = document.getElementById("display");
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    display.value += button.value;
  })
})

const toggleBtn = document.getElementById("toggle-theme");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  
  toggleBtn.textContent = document.body.classList.contains("light")?"🌙" : "☀️";
})