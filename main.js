import { fetchRipple } from "./js/fetch";
// register events, call other scripts from here. 

const loadbtn = document.getElementById("load-data");

loadbtn.addEventListener("click", ()=> {
    fetchRipple()
})
