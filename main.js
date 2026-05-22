const btnClick=document.querySelectorAll('.btn');
const modal =document.querySelector('.outlay');
const divBlur = document.querySelector('.card1');
const circleBlur = document.querySelectorAll('.circle');


btnClick.forEach((btn)=>{
    btn.addEventListener("click", myFunction);
})

const modalClose=document.querySelector('.cross-btn')

modalClose.addEventListener("click",closeOverlay);

function closeOverlay(){
     modal.classList.add("hidden");
    divBlur.classList.remove("blur-sm");
    circleBlur.forEach((crcl)=>{
        crcl.classList.remove("blur-sm");
        crcl.classList.remove("no-animation");
    });
    
}




function myFunction(){
    modal.classList.remove("hidden");
    divBlur.classList.add("blur-sm");
    circleBlur.forEach((crcl)=>{
        crcl.classList.add("blur-sm");
        crcl.classList.add("no-animation");
    });

}