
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

// Get the search box, results preview, posts, and trending topics.
const searchBox = document.getElementById("pond-search");
const searchPreview = document.getElementById("search-preview");
const trendingList = document.getElementById("trending-list");
const noTrendingEmotions = document.getElementById("no-trending-emotions");

// These are the feelings people can add to a post.
const emotions = ["Happy", "Sad", "Tired", "Stressed", "Excited", "Chill"];

// Count how many posts use each feeling, then show the most common first.
function updateTrendingEmotions() {
    const posts = document.querySelectorAll(".post-card");
    const emotionCounts = [];

    emotions.forEach((emotion) => {
        let count = 0;

        posts.forEach((post) => {
            const postTag = post.querySelector(".post-tag");

            if (postTag && postTag.textContent.toLowerCase().includes(emotion.toLowerCase())) {
                count += 1;
            }
        });

        if (count > 0) {
            emotionCounts.push({ name: emotion, count: count });
        }
    });

    emotionCounts.sort((first, second) => second.count - first.count);
    trendingList.textContent = "";

    // Add each emotion and its post count to the trending list.
    emotionCounts.forEach((emotion, index) => {
        const item = document.createElement("li");
        const number = document.createElement("span");
        const details = document.createElement("div");
        const name = document.createElement("h3");
        const postCount = document.createElement("p");

        number.textContent = String(index + 1).padStart(2, "0");
        name.textContent = emotion.name;
        postCount.textContent = emotion.count + " posts";

        details.appendChild(name);
        details.appendChild(postCount);
        item.appendChild(number);
        item.appendChild(details);
        trendingList.appendChild(item);
    });

    noTrendingEmotions.hidden = emotionCounts.length > 0;
}

// Find posts and trends that contain the words typed into search.
function searchPond() {
    const searchText = searchBox.value.trim().toLowerCase();
    const posts = document.querySelectorAll(".post-card");
    const trends = document.querySelectorAll(".trending-list li");
    let matchingPosts = 0;
    let matchingTrends = [];

    // Post text includes its feeling tag, so "happy" and "sad" work too.
    posts.forEach((post) => {
        const matches = post.textContent.toLowerCase().includes(searchText);
        post.hidden = !matches;

        if (matches) {
            matchingPosts += 1;
        }
    });

    // Hide trends that do not match and remember the ones that do.
    trends.forEach((trend) => {
        const matches = trend.querySelector("h3").textContent.toLowerCase().includes(searchText);
        trend.hidden = !matches;

        if (matches) {
            matchingTrends.push(trend.querySelector("h3").textContent);
        }
    });

    // Start with an empty preview, then fill it with the matching results.
    searchPreview.textContent = "";
    searchPreview.hidden = searchText === "";

    if (searchText === "") {
        return;
    }

    const postResult = document.createElement("p");
    postResult.textContent = matchingPosts + " matching post(s)";
    searchPreview.appendChild(postResult);

    if (matchingTrends.length > 0) {
        const trendResult = document.createElement("p");
        trendResult.textContent = "Trending: " + matchingTrends.join(", ");
        searchPreview.appendChild(trendResult);
    } else {
        const noTrendResult = document.createElement("p");
        noTrendResult.textContent = "No matching trends.";
        searchPreview.appendChild(noTrendResult);
    }
}

// Update the posts, trends, and preview every time someone types.
searchBox.addEventListener("input", searchPond);

// Fill the list on page load and update it whenever fresh posts arrive.
updateTrendingEmotions();
document.addEventListener("postsLoaded", () => {
    updateTrendingEmotions();
    searchPond();
});

const thoughtsLink = document.querySelector('a[href="#my-thoughts"]');
const feedSection = document.getElementById("feed-column");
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

// to get the home screen back from "the-pond" button
const pondlink = document.querySelector('a[href="#pond"].pond-nav-item');
const mythoughts = document.querySelector('a[href="#my-thoughts"].pond-nav-item');
const draftpage = document.querySelector('#draft-page');
const feedside = document.getElementById('feed-column');
const rightside = document.querySelector('.right-sidebar');
export function homepage(){
    if (draftpage) draftpage.hidden= true;
    if (feedside) {
        feedside.hidden = false;
        feedside.style.display='';}
    if (rightside) {
        rightside.hidden=false;
        rightside.style.display='';}
    pondlink?.classList.add('active');
    mythoughts?.classList.remove('active')
}
pondlink?.addEventListener('click',(e)=>{
    e.preventDefault();
    homepage();
})

// to get the main post interaction on clicking "share a thought" button
const sharethoughtbtn = document.querySelector('#shareThoughtBtn');
const editorbox = document.querySelector('.editor-box');
const postinput = document.querySelector('.post-input');
sharethoughtbtn?.addEventListener('click',(e)=>{
    if(typeof homepage =='function'){
        homepage();
    }

    editorbox?.scrollIntoView({behavior:'smooth',block:'center'});
    setTimeout(()=>{
        postinput?.focus({preventScroll:true});
    },150);
});
