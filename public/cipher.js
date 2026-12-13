/*caesar*/
function caesar(text, shift, mode){
    if (mode === "decrypt") shift = 26 - shift

 let results = ""

 for (const ch of text){
    if (/[a-z]/i.test(ch)){
        const base = ch === ch.toUpperCase() ? 65 : 97
        const num = ch.charCodeAt(0) - base
        const moved = (num + shift) % 26
        results += String.fromCharCode(moved + base)
    } else{
        results += ch
    }
 }

     return results
}

/*vig*/
function vigenere(text, key, mode){
    key = key.toLowerCase()

 let results = ""
 let k = 0

 for (const ch of text){
    if (/[a-z]/i.test(ch)){
        const base = ch === ch.toUpperCase() ? 65 : 97
        let shift = key.charCodeAt(k % key.length) - 97
        if (mode === "decrypt") shift = 26 - shift
        results += String.fromCharCode((ch.charCodeAt(0) - base + shift) % 26 + base)
        k++
    } else{
    results += ch
    }
 }

    return results
}

/*rail */
function rail(text, rails, mode){
     if (rails < 2 || rails >= text.length) return text

 const pattern = []
 let row = 0
 let dir = 1

 for (let i = 0; i < text.length; i++){
    pattern.push(row)
    if (row === 0) dir = 1
    else if (row === rails - 1) dir = -1
    row += dir
 }

 const order = []

 for (let r = 0; r < rails; r++){
    for (let i = 0; i < text.length; i++){
        if (pattern[i] === r) order.push(i)
        }
 }

 let results = ""

 if (mode === "encrypt"){
    for (const i of order) results += text[i]
    } else{
    const chars = []
    for (let j = 0; j < text.length; j++){
        chars[order[j]] = text[j]
    }
    results = chars.join("")
 }

     return results
}