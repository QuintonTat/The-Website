function showRow(id){
    document.getElementById(id).classList.remove("hidden");
}

function hideRow(id){
    document.getElementById(id).classList.add("hidden")
}

const cipherBox = document.getElementById("cipher");

cipherBox.addEventListener("input", () =>{
    const choice = cipherBox.value.toLowerCase().trim()

    if (choice === "caesar"){
            showRow("caesar");
            hideRow("vigenere")
            hideRow("de");
    } else if (choice === "vigenere"){
            showRow("vigenere");
            hideRow("caesar");
            hideRow("de");
    } else if (choice === "rail"){
            showRow("de");
             hideRow("caesar");
            hideRow("vigenere");
    } else{
             hideRow("caesar");
            hideRow("vigenere");
            hideRow("de");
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