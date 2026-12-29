let product_array=document.querySelectorAll(".product")
console.log(product_array.length)

let countCart=document.querySelector(".cart")
let countC=0

product_array.forEach(setupProduct)

function setupProduct(product) {
    let plus_button=product.querySelector(".plus")
    plus_button.addEventListener("click", function() {
    let countP=product.querySelector(".count")
    let number=parseInt(countP.textContent)
    ++number;
    countP.textContent=number.toString();
    countCart.textContent=++countC;
    })

     let minus_button=product.querySelector(".minus")
    minus_button.addEventListener("click", function() {
    let countP=product.querySelector(".count")
    let number=parseInt(countP.textContent)
    if (number>0) {
        number--
        countCart.textContent=--countC;
    }
    else {
        console.log("Item not in cart")
    }
    countP.textContent=number.toString()
})
}

