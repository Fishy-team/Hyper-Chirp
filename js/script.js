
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

// Get the search box, results preview, posts, and trending topics.
const searchBox = document.getElementById("pond-search");
const searchPreview = document.getElementById("search-preview");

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
        const matches = trend.textContent.toLowerCase().includes(searchText);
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
