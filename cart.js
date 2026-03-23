function loadCart() {
    fetch("https://restaurant.stepprojects.ge/api/Baskets/GetAll")
        .then((resp) => resp.json())
        .then((data) => {
            displayCart(data);
        });
}

loadCart();

function displayCart(cartArray) {
    let cartList = document.querySelector("#cart-items");
    cartList.innerHTML = "";

    let total = 0;

    cartArray.forEach((item) => {
        let itemDiv = document.createElement("div");
        itemDiv.className = "cart-item";

        itemDiv.innerHTML = `
            <img src="${item.product.image}">
            
            <div class="item-info">
                <p class="item-name">${item.product.name}</p>
                <p class="item-price">${item.price} ₾</p>
            </div>

            <div class="qty-controls">
                <button class="qty-btn" onclick="updateQty(${item.quantity - 1}, ${item.price}, ${item.product.id})">-</button>
                <span class="qty-num">${item.quantity}</span>
                <button class="qty-btn" onclick="updateQty(${item.quantity + 1}, ${item.price}, ${item.product.id})">+</button>
            </div>

            <button class="remove-btn" onclick="removeFromCart(${item.product.id})">
                <i class="fa-solid fa-trash"></i>
            </button>
        `;

        cartList.appendChild(itemDiv);
        total += item.price * item.quantity;
    });

    document.querySelector("#total").innerText = total.toFixed(2);
}


function updateQty(newQty, price, productId) {
    if (newQty < 1) return; 

    fetch(`https://restaurant.stepprojects.ge/api/Baskets/UpdateBasket`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            quantity: newQty,
            price: price,
            productId: productId,
        }),
    }).then(() => loadCart());
}

function removeFromCart(productId) {
    fetch(`https://restaurant.stepprojects.ge/api/Baskets/DeleteProduct/${productId}`, {
        method: "DELETE"
    }).then(() => loadCart());
}