let product_array=document.querySelectorAll(".product")
console.log(product_array.length)

let countCart=document.querySelector(".cart")
let countC=0

product_array.forEach(increase)
product_array.forEach(decrease)

function increase(product) {
    let plus_button=product.querySelector(".plus")
    plus_button.addEventListener("click", function() {
    let countP=product.querySelector(".count")
    let number=parseInt(countP.textContent)
    ++number;
    countP.textContent=number.toString();
    countCart.textContent=++countC;
    })
}

function decrease(product) {
    let minus_button=product.querySelector(".minus")
    minus_button.addEventListener("click", function() {
    let countP=product.querySelector(".count")
    let number=parseInt(countP.textContent)
    if (number>0) {
        number--
        countCart.textContent=--countC;
    }
    countP.textContent=number.toString()
})
}