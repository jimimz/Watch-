"use Stric"

const secdend = document.querySelector('.secdend')
const mint = document.querySelector('.mint')
const hour = document.querySelector('.hour')

let deg = 6

setInterval(function(){
let nowTime = new Date()

let sec = nowTime.getSeconds()
let min = nowTime.getMinutes()
let hou = nowTime.getHours()* 30;
secdend.style.transform = `rotateZ(${sec *deg}deg)`;
mint.style.transform = `rotateZ(${min * deg}deg)`;
hour.style.transform = `rotateZ(${hou + ((min * 6/12))}deg)`;
},1000)

