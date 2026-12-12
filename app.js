const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const button = document.getElementById("download-button");
const status = document.getElementById("download-status");
if (button && status) {
  button.addEventListener("click", () => {
    status.textContent = "Seu download está começando...";
  });
}
