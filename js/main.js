// Add click event for scroll up button
scrollBtn = document.querySelector(".scrollBtn");
window.addEventListener("scroll", ()=>{
scrollup()
})
scrollBtn.addEventListener('click',()=>{
window.scrollTo({
top : 0 ,
behavior : "smooth"
})
})
scrollup()
function scrollup(){
window.scrollY > 100 ? scrollBtn.classList.add('active') : scrollBtn.classList.
remove('active'); 
}




let hrs = document.getElementById("hrs");
let min = document.getElementById("min");
let sec = document.getElementById("sec");

setInterval(()=>{
    let currentTime = new Date();

    hrs.innerHTML = (currentTime.getHours()<10? "0":"") + currentTime.getHours();
    min.innerHTML = (currentTime.getMinutes()<10? "0":"") + currentTime.getMinutes();
    sec.innerHTML = (currentTime.getSeconds()<10? "0":"") + currentTime.getSeconds();

},1000);

var $count = document.getElementById("count"),
    $textarea = document.getElementById("text"),
    $maxLength = $textarea.getAttribute("maxlength");

$textarea.oninput = function(){
    $count.innerHTML = $maxLength - this.value.length;

    if($count.innerHTML == 0){
        $count.classList.add('zero');
    }
    else{
        $count.classList.remove('zero');
    }
};
