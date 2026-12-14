let p1count=document.getElementById("p1")

console.log(p1count)

let count=0

function increase() {
    count=count+1
    p1count.innerText=count;
}

function decrease() {
    count=count-1
    p1count.innerText=count;
}
