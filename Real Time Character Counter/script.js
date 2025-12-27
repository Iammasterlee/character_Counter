let textaEL=document.getElementById("textarea");
let totalCEL= document.getElementById("total-counter");
let remainingCEL=document.getElementById("remaining-counter");





textaEL.addEventListener("keyup", ()=>{     //the fxn  
    //     will    be triggered once the event handler keyup happens
    updateCounter();

})
updateCounter();
function updateCounter(){
   let  maxL=100;
   totalCEL.innerText= textaEL.value.length;
   remainingCEL.innerText=maxL-textaEL.value.length;
}