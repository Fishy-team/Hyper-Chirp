import { fetchRipple } from "./js/fetch";
// register events, call other scripts from here. 

const loadbtn = document.getElementById("load-data")
const formButton = document.querySelector('#profile-form-button')
const formDialog = document.querySelector('#profile-form-dialog')
const closeButton = document.querySelector("#profile-form-close");

formButton.addEventListener('click', () => {
  formDialog.showModal();
})

closeButton.addEventListener("click", () => {
  formDialog.close();
});


loadbtn.addEventListener("click", ()=> {
    fetchRipple()
})




