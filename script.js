const product_array=document.querySelectorAll(".product")
console.log(product_array.length)

const countCart=document.querySelector(".cart")
let countC=0

product_array.forEach(setupProduct)

function setupProduct(product) {
    const plus_button=product.querySelector(".plus")
    const minus_button=product.querySelector(".minus")
    
    const countP=product.querySelector(".count")
    let productCount=0;

    plus_button.addEventListener("click", function() {
        operation(1)
})
    minus_button.addEventListener("click", function() {
        operation(-1)
})
    
    function operation(changeBy) {
    if (changeBy===1 || (changeBy===-1 && productCount>0)) {
    productCount=productCount+(changeBy)
    countP.textContent=productCount
    countC=countC+(changeBy)
    countCart.textContent=countC
        }
    }
}

