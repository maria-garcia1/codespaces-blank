let input1 =document.querySelector(".input1");
let input2 =document.querySelector(".input2");
let button =document.querySelector(".button");
let title = document.querySelector(".title"); 
let desc = document.querySelector(".desc");
let img = document.querySelector(".bttmlmg");

document.querySelector(".button".addEventListener("click",function(){

let answer1 = input1.vaule;
console.log(answer1);
let answer2 = input2 = input2.vaule;
console.log(answer2);

if(input1 === "" && answer2 === ""){
title.innerHTML="Enter Answer";
  desc.innerHTML=""; img.src="";}
  
  
  else if(input1== "duabi chocolate"&& input2== "chessecake"){
    title.innerHTML="duabi chessecake"
    img.src=""
  }

  else if (input1==="nutella"&& input2==="chessecake"){
    title.innerHTML="Nutella Chessecake"
    img.src=""
  }

  else if(input1==="duabi chocolate" && input2==="cookie"){
    title.innerHTML="Duabi Chocolate Cookie"
    img.src=""
  }

  else if(input1==="nutella"&& input2==="cookie"){
    title.innerHTML="Nutella Chessecake"
    img.src=""
 }

 else{
    title.inner.HTML
 }