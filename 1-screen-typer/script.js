let h1=document.querySelector("h1");

window.addEventListener("keydown", (dets)=>{
    h1.innerText=dets.key;
})