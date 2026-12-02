
const studymodetimer = document.getElementById("studymode-timer");
const studymodebtn = document.querySelector(".sidebar-mode-pill");
const studyminutes= document.getElementById("study-minutes");
const clocktimer= document.getElementById("clock-timer");
const startbtn= document.getElementById("start-timer-btn");
const resetbtn= document.getElementById("reset-timer-btn");
const pausebtn= document.getElementById("pause-timer-btn");
const closebtn= document.getElementById("close-button");

studymodebtn.addEventListener("click",()=>{
    studymodetimer.classList.toggle("is-open");
})

let totalseconds = Number(studyminutes.value)*60;
let timerInterval =null;
// to show minutes and seconds MM:SS
function clockdisplay(){
const mins = Math.floor(totalseconds/60);
const secs = totalseconds%60;
clocktimer.textContent=`${String(mins).padStart(2,"0")}:${String(secs).padStart(2,"0")}`;

}
clockdisplay();
closebtn.addEventListener("click",()=>{
    studymodetimer.classList.remove("is-open");
})

startbtn.addEventListener("click",()=>{
    if(timerInterval !==null){
        clearInterval(timerInterval);
    }
    timerInterval= setInterval(()=>{
        if(totalseconds>0){
            totalseconds--;
            clockdisplay();
        }else{
            clearInterval(timerInterval);
            timerInterval=null;
        }
    },1000);
});

pausebtn.addEventListener("click",()=>{
    if(timerInterval!==null){
        clearInterval(timerInterval);
        timerInterval=null;
    }
});

resetbtn.addEventListener("click", ()=>{
    if(timerInterval!==null){
        clearInterval(timerInterval);
        timerInterval=null;
    }
    totalseconds=Number(studyminutes.value)*60;
    clockdisplay();
});
