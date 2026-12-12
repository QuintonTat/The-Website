function showRow(id){
    document.getElementById(id).classList.remove("hidden");
}

function hideRow(id){
    document.getElementById(id).classList.add("hidden");
}

const cipherBox = document.getElementById("cipher");

cipherBox.addEventListener("input", () =>{
    const choice = cipherBox.ariaValueMax.toLowerCase().trim()

    if (choice === "caesar"){

    } else if (choice === "vigenere"){

    } else if (choice === "base64"){

    } else{

    }
});