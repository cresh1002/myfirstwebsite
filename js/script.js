const showButton = document.querySelector('#AboutButton');
const message = document.querySelector('#Aboutparagraph');

showButton.addEventListener("click", function() {
    console.log("Button clicked!");
    message.hidden = false;
});