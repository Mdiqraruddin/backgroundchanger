const p=document.getElementById("parent");

const btn=document.querySelector("button");


p.addEventListener('click',(e)=>{
const child=e.target;
let body=document.querySelector("body");
 body.style.animation = "none"; 
body.style.backgroundColor=child.id;
})