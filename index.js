//COUNTER PROGRAM
const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");
const increaseBtn = document.getElementById("increaseBtn");
const counth1 = document.getElementById("counth1");
let count=Number(localStorage.getItem("count")) || 0;

counth1.textContent = count;

decreaseBtn.onclick = function(){
    count--;
    counth1.textContent = count;
    localStorage.setItem("count",count);
}

increaseBtn.onclick = function(){
    count++;
    counth1.textContent = count;
    localStorage.setItem("count",count);
}

resetBtn.onclick = function(){
    count=0;
    counth1.textContent = count;
    localStorage.setItem("count",count);
}