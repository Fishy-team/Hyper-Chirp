
const studymodetimer = document.getElementById("studymode-timer");
const studymodebtn = document.querySelector(".sidebar-mode-pill");
const studyminutes= document.getElementById("study-minutes");
const clocktimer= document.getElementById("clock-timer");
const startbtn= document.getElementById("start-timer-btn");
const resetbtn= document.getElementById("reset-timer-btn");
const pausebtn= document.getElementById("pause-timer-btn");
const closebtn= document.getElementById("close-button");
const editForm = document.querySelector(".editor-box");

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

const thoughtsLink = document.querySelector('a[href="#my-thoughts"]');
const feedSection = document.querySelector(".feed-column");
const draftPage = document.getElementById("draft-page");
const closeBtn = document.getElementById("close-btn");
const draftBox = document.getElementById("draft-box");
const saveDraftBtn = document.getElementById("savedraft-btn");
const savedDraftsContainer = document.getElementById("saved-drafts");

const DRAFTS_KEY = "pond_drafts";

// Open Drafts page
thoughtsLink.addEventListener("click", (e) => {
  e.preventDefault();
  feedSection.style.display = "none";
  draftPage.hidden = false;
  thoughtsLink.classList.add("active");
});

// Close Drafts page with cross button
closeBtn.addEventListener("click", () => {
  draftPage.hidden = true;
  feedSection.style.display = "";
  thoughtsLink.classList.remove("active");
});

function loadDrafts() {
  return JSON.parse(localStorage.getItem(DRAFTS_KEY) || "[]");
}

function saveDrafts(drafts) {
  localStorage.setItem(DRAFTS_KEY, JSON.stringify(drafts));
}

function renderDrafts() {
  const drafts = loadDrafts();
  savedDraftsContainer.innerHTML = "";

  drafts.forEach((draft) => {
    const item = document.createElement("div");
    item.className = "saved-draft-item";
    item.textContent = draft.text;
    savedDraftsContainer.appendChild(item);
  });
}

saveDraftBtn.addEventListener("click", () => {
  const text = draftBox.value.trim();
  if (!text) return;

  const drafts = loadDrafts();
  drafts.unshift({ id: Date.now(), text });
  saveDrafts(drafts);

  draftBox.value = "";
  renderDrafts();
});

renderDrafts();

//unfocus the submit button after posting so the editorbox goes back to normal size
if (editForm) {
  editForm.addEventListener("submit", () => {
    document.activeElement?.blur();
  });
}
