function genclr(){

let red=Math.floor(Math.random()*256);
let green=Math.floor(Math.random()*256);
let blue=Math.floor(Math.random()*256);


let color=`rgb(${red},${green},${blue})`

let colorbox=document.querySelector('.boxclr');
console.log(color)

colorbox.style.backgroundColor=color;

colorname=document.querySelector('.clrname').innerHTML=color;
}

let btn=document.querySelector('.btn');
btn.addEventListener("click",genclr);
window.addEventListener("load",genclr)