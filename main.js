// PAGE LOAD
window.onload = function () {

    let cart = JSON.parse(localStorage.getItem("cartItems")) || [];
    let cartList = document.getElementById("cart-list");
    let total = 0;

    // CART PAGE LIST
    if (cartList) {
        cartList.innerHTML = "";

        cart.forEach((item, index) => {

            let li = document.createElement("li");

            li.innerHTML = `
                <b>${item.name}</b> - ₹${item.price}
                <br><br>
                Qty:
                <button onclick="decreaseQty(${index})">➖</button>
                ${item.qty}
                <button onclick="increaseQty(${index})">➕</button>
                <br><br>
                <button onclick="removeItem(${index})">🗑</button>
            `;

            cartList.appendChild(li);

            total += item.price * item.qty;
        });
    }

    // COUNT + TOTAL
    let countEl = document.getElementById("cart-count");
    let priceEl = document.getElementById("total-price");

    if (countEl) countEl.innerText = cart.length;
    if (priceEl) priceEl.innerText = total;
};

// ADD TO CART
function addToCart(name, price) {

    let cart = JSON.parse(localStorage.getItem("cartItems")) || [];

    let found = cart.find(item => item.name === name);

    if (found) {
        found.qty++;
    } else {
        cart.push({ name, price, qty: 1 });
    }

    localStorage.setItem("cartItems", JSON.stringify(cart));

    alert("🛒 " + name + " added!");
}

// INCREASE
function increaseQty(index) {
    let cart = JSON.parse(localStorage.getItem("cartItems"));
    cart[index].qty++;
    localStorage.setItem("cartItems", JSON.stringify(cart));
    location.reload();
}

// DECREASE
function decreaseQty(index) {
    let cart = JSON.parse(localStorage.getItem("cartItems"));

    if (cart[index].qty > 1) {
        cart[index].qty--;
    } else {
        cart.splice(index, 1);
    }

    localStorage.setItem("cartItems", JSON.stringify(cart));
    location.reload();
}

// REMOVE
function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem("cartItems"));
    cart.splice(index, 1);
    localStorage.setItem("cartItems", JSON.stringify(cart));
    location.reload();
}
function submitForm(event) {
    event.preventDefault();
    alert("Thank you for your feedback!");
}
function searchItem() {
    let input = document.getElementById("search").value.toLowerCase();
    let products = document.getElementsByClassName("product");

    for (let i = 0; i < products.length; i++) {
        let name = products[i].innerText.toLowerCase();

        if (name.includes(input)) {
            products[i].style.display = "block";
        } else {
            products[i].style.display = "none";
        }
    }
}
function placeOrder() {

    let name = document.getElementById("name").value;
    let address = document.getElementById("address").value;
    let phone = document.getElementById("phone").value;

    let cart = JSON.parse(localStorage.getItem("cartItems")) || [];

    if (!name || !address || !phone) {
        alert("Please fill all details");
        return;
    }

    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    let summary = "Order Summary:\n\n";
    let total = 0;

    cart.forEach(item => {
        summary += `${item.name} x${item.qty} = ₹${item.price * item.qty}\n`;
        total += item.price * item.qty;
    });

    summary += `\nTotal: ₹${total}`;

    alert(summary);

    alert("🎉 Order Placed Successfully!");

    localStorage.removeItem("cartItems");
    location.reload();
}
