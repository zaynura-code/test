let elbtn = document.getElementById("btn")
elbtn.addEventListener("click", () => {
    document.body.classList.toggle("dark")
    if (document.body.classList.contains ("dark")){
        elbtn.textContent = "⛅ Light Mode"
        }else{
            elbtn.textContent = "🌙 Dark Mode"
        }
})