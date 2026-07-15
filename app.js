var counterEl = document.getElementById('count');
var minusBtn = document.getElementById('minus-btn');

var counter = 0;
counterEl.innerHTML = counter



function increment() {
    counter++;
    counterEl.innerHTML = counter
    minusBtn.style.visibility = "visible"
}


function decrement() {
    if (counter > 0) {
        counter--;
        counterEl.innerHTML = counter
    }

    if (counter === 0) {
        minusBtn.style.visibility = "hidden"
    }
}