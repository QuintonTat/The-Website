// Types text into an element one character at a time.
// Returns a Promise, so you can wait for it to finish with `await`.
function typeText(element, text, speed) {
  return new Promise((resolve) => {
    let i = 0;
    element.textContent = "";

    const timer = setInterval(() => {
      element.textContent += text[i];   // add character number i
      i++;                              // move on to the next one

      if (i >= text.length) {           // all characters typed?
        clearInterval(timer);           // stop the timer
        resolve();                      // tell `await` we're done
      }
    }, speed);
  });
}

// Find the heading and remember the text that's written in the HTML
const heading = document.querySelector(".heading");
const fullText = heading.textContent;

// Type it out as soon as the page has loaded
typeText(heading, fullText, 60);