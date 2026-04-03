let cart = JSON.parse(localStorage.getItem("cart")) || [];

let container = document.getElementById("cart-container");
let totalPrice = document.getElementById("total-price");

function displayCart() {

    container.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {

        total += item.price * item.qty;

     container.innerHTML += `
<div class="cart-item">
    <img src="${item.img}">

    <div class="details">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>

        <div class="qty-box">
            <button class="qty-btn minus" onclick="decrease(${index})">−</button>
            <span class="qty">${item.qty}</span>
            <button class="qty-btn plus" onclick="increase(${index})">+</button>
        </div>

        <button class="delete-btn" onclick="removeItem(${index})">
            Delete
        </button>
    </div>
</div>
`;
    });

    totalPrice.innerText = "Total: ₹" + total;
}

function increase(i) {
    cart[i].qty++;
    update();
}

function decrease(i) {
    if (cart[i].qty > 1) {
        cart[i].qty--;
    } else {
        cart.splice(i, 1);
    }
    update();
}

function removeItem(i) {
    cart.splice(i, 1);
    update();
}

function update() {
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

displayCart();

