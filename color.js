const genratebtn = document.getElementById("generatebtn");
const colorPellate = document.getElementById("colorPellate");

genratebtn.addEventListener("click", generatePellate);

function generatePellate() {
  colorPellate.innerHTML = "";

  for (let i = 0; i < 5; i++) {
    const color = generateRandomColor();
    const colorBox = createColorBox(color);
    colorPellate.appendChild(colorBox);
  }
}
function generateRandomColor() {
  const letter = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letter[Math.floor(Math.random()*16)];
  }
  return color;
}
function createColorBox(color){
    const colorBox=document.createElement('div')
    colorBox.classList.add('color-box')
    colorBox.style.backgroundColor = color
    colorBox.textContent=color
    return colorBox
}
