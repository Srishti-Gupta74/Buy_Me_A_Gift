const productCards = document.querySelectorAll(".product-card")

const cartQuantityDisplay = document.querySelector(".cart-quantity")
let cartQuantity = 0

productCards.forEach(setupProduct)

function setupProduct(product) {
    const increaseButton = product.querySelector(".increase-quantity")
    const decreaseButton = product.querySelector(".decrease-quantity")

    const productQuantityDisplay = product.querySelector(".product-quantity")
    let productQuantity = 0

    increaseButton.addEventListener("click", function () {
        updateQuantity(1)
    })
    decreaseButton.addEventListener("click", function () {
        updateQuantity(-1)
    })

    function updateQuantity(changeBy) {
        if (productQuantity+changeBy>=0) {
            productQuantity += changeBy
            productQuantityDisplay.textContent = productQuantity
            cartQuantity += changeBy
            cartQuantityDisplay.textContent = cartQuantity
        }
    }
}

