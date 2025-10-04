
// const developer ='Faizan';
// alert("Welcome to code world"+ developer +''
// )
// let fruit=["22","banana","09"]
// let NewArray= fruit.map(function(item,index){
//     return item.toUpperCase(); 
// })
// function toggleChange(){
// document.getElementById("heading").innerText ="WELCOME TO CODE WORLD OF FAIZAN!";
// document.getElementById("heading").style.color = "red";
// document.body.style.background="black";
// }
let isChanged = false;

function toggleChange() {
  let heading = document.getElementById("heading");

  if (!isChanged) {
    heading.innerText = "WELCOME TO CODE WORLD OF FAIZAN!";
    heading.style.color = "red";
    document.body.style.background = "black";
    document.body.style.fontFamily =  "Open Sans";
    document.body.style.border =  "2px black";
    document.body.style.width =  "2px black";

    image.style.display="block";

    isChanged = true;
  } else {
    heading.innerText = "Hello Faizi!";
    heading.style.color = "black";
    document.body.style.background = "grey";
    isChanged = false;
    document.body.style.fontSize = "none";

    image.style.display="none";
  }
}

// // let students=['faizi'];
// // console.log('Ali');
// // console.log('zain');
// // student.push('khan');
// // student.shift('khan');
// // console.log(students);
function multiplyBy5(num){
  return 5*4;
}