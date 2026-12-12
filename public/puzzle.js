function copyCipher(element) {
    const text = element.innerText;

    navigator.clipboard.writeText(text).then(() => {
        element.title = "Copied!";
    });
}