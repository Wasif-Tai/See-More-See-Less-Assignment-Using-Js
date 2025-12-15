let paragraph = document.getElementById("paragraph")
let btn = document.getElementById("btn")
// console.log(btn)


let expandParaText = `Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi animi iure eligendi vitae ea quam libero expedita praesentium rerum incidunt.`


function expand() {
    if (btn.innerText.toLowerCase() == "see more") {
        paragraph.innerHTML = expandParaText
        btn.innerHTML = "See Less"
    } else {
        btn.innerHTML = "See More"
        paragraph.innerHTML = expandParaText.slice(0, 40)
    }

}