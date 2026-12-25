
let cart = [];

// Add product to cart

function addToCart(name, price) {

    let existingProduct = cart.find(
        item => item.name === name
    );

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    updateCart();

    alert(name + " added to your cart!");

}


// Display cart products

function updateCart() {

    let cartItems = document.getElementById("cart-items");

    let cartCount = document.getElementById("cart-count");

    let cartTotal = document.getElementById("cart-total");

    cartItems.innerHTML = "";

    let total = 0;

    let totalItems = 0;


    if (cart.length === 0) {

        cartItems.innerHTML =
        '<p class="empty-cart">Your cart is empty. Add some delicious coffee!</p>';

    }


    cart.forEach((item, index) => {

        let itemTotal = item.price * item.quantity;

        total += itemTotal;

        totalItems += item.quantity;


        cartItems.innerHTML += `

            <div class="cart-item">

                <div class="cart-info">

                    <h3>${item.name}</h3>

                    <p>Rs. ${item.price} each</p>

                    <p>Subtotal: Rs. ${itemTotal}</p>

                </div>


                <div class="cart-controls">

                    <button onclick="changeQuantity(${index}, -1)">
                        -
                    </button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${index}, 1)">
                        +
                    </button>

                    <button class="remove-btn"
                    onclick="removeItem(${index})">
                        Remove
                    </button>

                </div>

            </div>

        `;

    });


    cartCount.textContent = totalItems;

    cartTotal.textContent = total.toLocaleString("en-PK");

}


// Increase or decrease quantity

function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    updateCart();

}


// Remove product from cart

function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}


// Checkout through WhatsApp

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    let message = "Hello DIVE COFFEE! ☕\n\nI want to place an order:\n\n";

    let total = 0;

    cart.forEach(item => {

        let itemTotal = item.price * item.quantity;

        message += item.name + " x " + item.quantity +
        " = Rs. " + itemTotal + "\n";

        total += itemTotal;

    });

    message += "\nTotal Bill: Rs. " + total;

    message += "\n\nPlease confirm my order. Thank you!";


    // Replace this with your own WhatsApp number

    let phone = "923001234567";

    let whatsappURL =
    "https://wa.me/" + phone +
    "?text=" + encodeURIComponent(message);


    window.open(whatsappURL, "_blank");

}


// Initialize cart display

updateCart();
