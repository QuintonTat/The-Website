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
             hideRow("pc")
    } else if (choice === "vigenere"){
            showRow("vigenere");
            hideRow("caesar");
            hideRow("de");
             hideRow("pc")
    } else if (choice === "rail"){
            showRow("de");
             hideRow("caesar");
            hideRow("vigenere");
             hideRow("pc")
    } else{
             hideRow("caesar");
            hideRow("vigenere");
            hideRow("de");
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