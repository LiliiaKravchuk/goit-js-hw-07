function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const changeT = document.querySelector(".color");
const change = document.querySelector(".change-color");

change.addEventListener("click", function () {
  changeT.textContent =
    document.getElementsByTagName("body")[0].style.backgroundColor;
  document.body.style.backgroundColor = `${getRandomHexColor()}`;
});
