// init my vars

const messageContainer = document.querySelector('#display');
const changeTextBtn = document.querySelector('#changer');

let message = 'Damn dude this hurts!';
let message2= 'Why are you so mean to me TwT'
let clickCount = 0;
let body = document.querySelector('#body');

console.log(messageContainer);
console.log(message);

//event listener
console.log(changeTextBtn);

changeTextBtn.addEventListener ('click', function(){
    clickCount++;
    if (clickCount === 1){
    messageContainer.textContent = message;
    clickedOnce = true;
    messageContainer.style.color = 'crimson';
    } else if (clickCount === 2){
        messageContainer.textContent = message2;
        messageContainer.style.color = 'white';
        body.style.backgroundColor = 'blue';
    } else {
        messageContainer.textContent = 'Flip off! I am not changing anymore ∩ (◣_◢) ∩';
        messageContainer.style.color = 'crimson';
        body.style.backgroundColor = 'black';
    }
});











/*
//init my vars

const display = document.querySelector('#display');
const changeBtn = document.querySelector('#changer');

let userName = 'Elom Tusk';
let userAge  = 135;
//document.querySelector('#display').textContent = 'hello world!';


console.log(changeBtn);

changeBtn.onclick = function() {
    display.textContent = `welcome ${userName} happy ${userAge} years old`;
};
*/