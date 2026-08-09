const time = document.querySelector('.Time')
const button = document.querySelector('.button')
const Wait = document.querySelector('.Popup')

let startTime;
let timerID;
button.addEventListener('click', () => {
    if (button.textContent == 'CLICK!') {
        Wait.style.opacity = 1
        Wait.textContent = "Waiting for next start"
        button.textContent = 'Start'
        time.style.opacity = 1
let reaction = Date.now() - startTime
time.textContent = reaction / 1000 + "s"
return
}
    

clearTimeout(timerID);
Wait.style.opacity = 0
let randomTime = Math.floor(Math.random() * 4000) + 1000;

timerID = setTimeout(() => {
    startTime = Date.now();
    button.textContent = 'CLICK!';
}, randomTime);
});
