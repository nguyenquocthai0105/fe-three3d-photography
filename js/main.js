window.addEventListener("load", () => {

const loading = document.getElementById("loadingScreen")

setTimeout(()=>{

loading.style.opacity = "0"

setTimeout(()=>{
loading.style.display = "none"
},1000)

},2000)

})