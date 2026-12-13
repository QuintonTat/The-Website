function showRow(id){
    const el = document.getElementById(id)
     if (el) el.classList.remove("hidden")
}

function hideRow(id){
    const el = document.getElementById(id)
    if (el) el.classList.add("hidden")
}
const cipherBox = document.getElementById("cipher");

cipherBox.addEventListener("input",()=>{
 const choice = cipherBox.value.toLowerCase().trim()

 hideRow("caesar")
 hideRow("vigenere")
 hideRow("railrow")
 hideRow("de")
 hideRow("pc")

 if (choice === "caesar"){
    showRow("caesar")
    casBox.dispatchEvent(new Event("input"))
 } else if (choice === "vigenere"){
    showRow("vigenere")
    vigBox.dispatchEvent(new Event("input"))
} else if (choice === "rail"){
    showRow("railrow")
    railBox.dispatchEvent(new Event("input"))
 }
});

const casBox = document.getElementById("shift");

casBox.addEventListener("input",()=>{
 casBox.value = casBox.value.replace(/[^0-9]/g,"")

 let shift = parseInt(casBox.value)

    if (!isNaN(shift)){
    if (shift > 26) shift = 26
    if (shift < 1) shift = 1
        casBox.value = shift

  showRow("de")
    deBox.dispatchEvent(new Event("input"))
 }else{
    hideRow("de")
    hideRow("pc")
 }
})

const vigBox = document.getElementById("word");

vigBox.addEventListener("input",()=>{
    vigBox.value = vigBox.value.replace(/[^a-zA-Z]/g,"")

    const word = vigBox.value.trim()

    if (/^[a-zA-Z]+$/.test(word)){
    showRow("de")
            deBox.dispatchEvent(new Event("input"))
    } else{
            hideRow("de")
            hideRow("pc")
        }
});

const railBox = document.getElementById("rails");

railBox.addEventListener("input",()=>{
    railBox.value = railBox.value.replace(/[^0-9]/g,"")

 const n = parseInt(railBox.value)

 if (!isNaN(n) && n >= 2){
  showRow("de")
         deBox.dispatchEvent(new Event("input"))
 } else{
    hideRow("de")
    hideRow("pc")
 }
});

const deBox = document.getElementById("mode");

deBox.addEventListener("input",() =>{
    const deChoice =deBox.value.toLowerCase().trim()

    if (deChoice === "decrypt" || deChoice ==="encrypt" ){
        showRow("pc")
    } else{
        hideRow("pc")
    }
});

const textBox = document.getElementById("text");
const outBox = document.getElementById("out");

let results = ""

textBox.addEventListener("keydown",(e)=>{
    if (e.key !== "Enter") return

 const choice = cipherBox.value.toLowerCase().trim()
 const mode = deBox.value.toLowerCase().trim()
 const text = textBox.value

if (choice === "caesar"){
    results = caesar(text, parseInt(casBox.value), mode)
} else if (choice === "vigenere"){
    results = vigenere(text, vigBox.value, mode)
} else if (choice === "rail"){
    results = rail(text, parseInt(railBox.value), mode)
} else{
    return
}

typeOut(outBox, "→ " + results)
})

function typeOut(el, text){
 el.textContent = ""
 if (!text) return

 const span = document.createElement("span")
 span.className = "typewriter"
 span.style.setProperty("--n", text.length)
 span.textContent = text

 el.appendChild(span)
}