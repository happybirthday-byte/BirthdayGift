const music=document.getElementById("bgMusic");

// audio

function startGift(){

nextPage("game");

}

function toggleMusic(){

if(music.paused){

music.play();

}else{

music.pause();

}

}

// pindah halaman

function nextPage(id){

document
.querySelector(".active")
.classList.remove("active");

document
.getElementById(id)
.classList.add("active");

/* audio mulai saat surat */

if(id==="letter"){

music.volume=.5;

let playPromise=
music.play();

if(playPromise!==undefined){

playPromise
.then(()=>{})
.catch(()=>{

console.log("audio diblokir");

});

}

}

}

// ===================
// MINI GAME BINTANG
// ===================

let score=0;
let time=15;

const star=
document.getElementById("starGame");

const scoreText=
document.getElementById("score");

const timer=
document.getElementById("timer");

function randomPosition(){

let gameArea=
document.querySelector(".game-area");

let maxX=
gameArea.offsetWidth-50;

let maxY=
gameArea.offsetHeight-50;

let x=
Math.random()*maxX;

let y=
Math.random()*maxY;

star.style.left=
x+"px";

star.style.top=
y+"px";

}

star.addEventListener("click",()=>{

score++;

scoreText.innerText=
score;

star.style.transform=
"scale(1.4)";

setTimeout(()=>{

star.style.transform=
"scale(1)";

},100);

randomPosition();

if(score>=10){

alert("🎉 Yeay kamu menang!");

score=0;
time=15;

scoreText.innerText=0;
timer.innerText=15;

setTimeout(()=>{

nextPage("letter");

},1000);

}

});

setInterval(()=>{

if(

document
.getElementById("game")
.classList.contains("active")

){

time--;

timer.innerText=
time;

if(time<=0){

alert("⏰ Waktu habis!");

time=15;
score=0;

timer.innerText=15;
scoreText.innerText=0;

randomPosition();

}

}

},1000);

randomPosition();