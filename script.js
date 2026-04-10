var container=document.querySelector("#container")
var btn=document.querySelector("#btn")
var icon=document.querySelector('#icon')
btn.addEventListener('click',()=>{
    if (container.classList.contains("dark")){
        btn.innerHTML="OFF"
        container.classList.remove("dark")
        container.classList.add("light")
        icon.classList.remove("ri-lightbulb-line")
        icon.classList.add("ri-lightbulb-flash-fill")
       
    }
    else{
        btn.innerHTML="ON"
        container.classList.remove("light")
        container.classList.add("dark")
        icon.classList.remove("ri-lightbulb-flash-fill")       
        icon.classList.add("ri-lightbulb-line")
    }


})