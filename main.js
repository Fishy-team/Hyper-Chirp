import { fetchRipples, createPost, likeRipple, getBackendStatus } from "./js/fetch.js";
// register events, call other scripts from here. 

const formButton = document.querySelector('#profile-form-button');
const formDialog = document.querySelector('#profile-form-dialog');
const profileForm = document.getElementById("profile-form");
const form = document.querySelector(".editor-box");
const postsFeed = document.querySelector('#posts-feed');
const statusIndicator = document.getElementById("status-indicator");

let selectedTag= "";
const moodButtons = document.querySelectorAll(".mood-btn");

//mood/tag selection (used AI here: not directly for the code but to understand the logic of selecting/unselecting tags when clicking on the buttons)
moodButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (selectedTag === button.dataset.tag) {
      //clicking twice on same button, unselects it
      selectedTag = "";
      button.classList.remove("active");
    } else {
      //removes active from all buttons,then highlights the clicked one
      moodButtons.forEach((btn) => btn.classList.remove("active"));
      selectedTag = button.dataset.tag;
      button.classList.add("active");
    }
  });
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(form);

  const payload = {
    author_name: localStorage.getItem("profileName") || "Anonymous Fish",
    content: formData.get("content"),
    tag: selectedTag || null,
    author_avatar: formData.has("is_anonymous") == false ? (localStorage.getItem("profileAvatar") || "assets/octopus.png") : "assets/octopus.png",
    is_anonymous: formData.has("is_anonymous"),
  } 
  createPost(payload);
  selectedTag = "";   //resets the selected tag after submit
  moodButtons.forEach((btn) => btn.classList.remove("active")); //removes active from all buttons after submit
});

profileForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("profile-form-display-name")
    const avatar = document.querySelector('input[name="avatar"]:checked').value;

    localStorage.setItem("profileName", name.value)
    localStorage.setItem("profileAvatar", avatar)

    formDialog.close();

    setProfile()


})

formButton.addEventListener('click', () => {
  formDialog.showModal();
})

// initial load after 0 millis
let delay = 0;
(function loop() {
  setTimeout(() => {
    // next load after x millis
    delay = 5000
    fetchRipples()

    loop();
  }, delay);
})();


let statusDelay = 0;
(function statusLoop() {
  setTimeout(async () => {
    statusDelay = 50000
    const backendStatus = await getBackendStatus();

    if(backendStatus == true) {
      statusIndicator.setAttribute("src", "assets/wave.png")
      statusIndicator.setAttribute("alt", "Backend is available")
    } else {
      statusIndicator.setAttribute("src", "assets/dead-fish.png")
      statusIndicator.setAttribute("alt", "Backend not available")
    }

    statusLoop();
  }, statusDelay);
})();

postsFeed.addEventListener('click',(e)=>{
  const likeBtn = e.target.closest('.like-btn');
  if(!likeBtn) return;
  likeRipple(likeBtn.dataset.id, likeBtn);
})

if(localStorage.getItem("profileName") == null) {
  formDialog.showModal()  
} else {
  setProfile()
}

function setProfile() {

    const profileName = document.getElementById('profile-name') 
    profileName.innerHTML = localStorage.getItem("profileName")

    const postFormAvatar = document.getElementById("post-form-avatar")
    const userAvatar = document.getElementById('user-avatar')
    userAvatar.setAttribute("src", localStorage.getItem("profileAvatar"))
    postFormAvatar.setAttribute("src", localStorage.getItem("profileAvatar"))
}

