let cart = JSON.parse(localStorage.getItem("cart")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];

function addToCart(name, price) {
    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart");
}

function loadCart() {
    let list = document.getElementById("cartItems");
    let total = 0;

    cart.forEach(item => {
        let li = document.createElement("li");
        li.textContent = item.name + " - ₹" + item.price;
        list.appendChild(li);
        total += item.price;
    });

    document.getElementById("total").textContent = "Total: ₹" + total;
}

function placeOrder() {
    orders.push(cart);
    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.removeItem("cart");
    alert("Order placed!");
}

function loadOrders() {
    let list = document.getElementById("orders");

    orders.forEach(order => {
        let li = document.createElement("li");
        li.textContent = JSON.stringify(order);
        list.appendChild(li);
    });
}

if (document.getElementById("cartItems")) loadCart();
if (document.getElementById("orders")) loadOrders();