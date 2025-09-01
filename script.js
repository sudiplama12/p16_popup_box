
const submitBtn = document.getElementById("Submitbtn");
const popup = document.getElementById("pop_up");
const closeBtn = document.getElementById("closebtn");

submitBtn.addEventListener('click',()=>{
    popup.classList.add('active')
})
closeBtn.addEventListener('click',()=>{
    popup.classList.remove('active')
})
