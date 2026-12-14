// Select all cart items
const cartItems = document.querySelectorAll(".cart-item");

// Select total price element
const totalElement = document.getElementById("total");

// Function to calculate total price
function updateTotal() {

    let total = 0;

    const items = document.querySelectorAll(".cart-item");

    items.forEach(function(item) {

        const price = Number(item.dataset.price);

        const quantity = Number(
            item.querySelector(".quantity").textContent
        );

        total += price * quantity;

    });

    totalElement.textContent = total.toFixed(2);
}


// Add events to each cart item
cartItems.forEach(function(item) {

    const plusButton = item.querySelector(".plus");

    const minusButton = item.querySelector(".minus");

    const deleteButton = item.querySelector(".delete");

    const likeButton = item.querySelector(".like");

    const quantityElement = item.querySelector(".quantity");


    // Increase quantity
    plusButton.addEventListener("click", function() {

        let quantity = Number(quantityElement.textContent);

        quantity++;

        quantityElement.textContent = quantity;

        updateTotal();

    });


    // Decrease quantity
    minusButton.addEventListener("click", function() {

        let quantity = Number(quantityElement.textContent);

        if (quantity > 1) {

            quantity--;

            quantityElement.textContent = quantity;

            updateTotal();
        }

    });


    // Delete item
    deleteButton.addEventListener("click", function() {

        item.remove();

        updateTotal();

    });


    // Like or unlike item
    likeButton.addEventListener("click", function() {

        likeButton.classList.toggle("liked");

        if (likeButton.classList.contains("liked")) {
            likeButton.textContent = "♥";
        } else {
            likeButton.textContent = "♡";
        }

    });

});

// Calculate initial total
updateTotal();