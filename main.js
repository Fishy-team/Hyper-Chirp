import { fetchRipples, createPost } from "./js/fetch.js";
// register events, call other scripts from here. 

const loadbtn = document.getElementById("load-data")
const formButton = document.querySelector('#profile-form-button')
const formDialog = document.querySelector('#profile-form-dialog')
const closeButton = document.querySelector("#profile-form-close");
const profileForm = document.getElementById("profile-form")
const form = document.querySelector(".editor-box");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(form);

  const payload = {
    author_name: localStorage.getItem("profileName") || "Anonymous Fish",
    content: formData.get("content"),
    tag: formData.get("tag"),
    is_anonymous: formData.has("is_anonymous"),
  } 
  createPost(payload);
});

profileForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("profile-form-display-name")
    
    localStorage.setItem("profileName", name.value)
    formDialog.close();
    const profileName = document.getElementById('profile-name') 
    profileName.innerHTML = localStorage.getItem("profileName")
})

formButton.addEventListener('click', () => {
  formDialog.showModal();
})

closeButton.addEventListener("click", () => {
  formDialog.close();
});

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


if(localStorage.getItem("profileName") == null) {
  formDialog.showModal()  
} else {
  const profileName = document.getElementById('profile-name') 
  profileName.innerHTML = localStorage.getItem("profileName")
}




