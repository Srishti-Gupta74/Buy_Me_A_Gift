const product_array=document.querySelectorAll(".product")
console.log(product_array.length)

const countCart=document.querySelector(".cart")
let countC=0

product_array.forEach(setupProduct)

function setupProduct(product) {
    const plus_button=product.querySelector(".plus")
    const countP=product.querySelector(".count")
    let productCount=0;
    plus_button.addEventListener("click", function() {
    countP.textContent=++productCount
    countCart.textContent=++countC;
    })

    const minus_button=product.querySelector(".minus")
    minus_button.addEventListener("click", function() {
    
    if (productCount>0) {
        countP.textContent=--productCount
        countCart.textContent=--countC;
    }
    else {
        console.log("Item not in cart")
    }
})
}

