const o1 = document.querySelector("#name-input");
const o2 = document.querySelector("#name-output");

document.addEventListener("input", (event) => {
//   const ovalue = event.currentTarget.o1;
  const ovalue = event.target.value;
  o2.textContent = o1 === "" ? "Anonymous" : ovalue.trim();
});
