const productCards = document.querySelectorAll(".product")

const cartQuantityDisplay = document.querySelector(".cart")
let cartQuantity = 0

productCards.forEach(setupProduct)

function setupProduct(product) {
    const increaseButton = product.querySelector(".plus")
    const decreaseButton = product.querySelector(".minus")

    const productQuantityDisplay = product.querySelector(".count")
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

