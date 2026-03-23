let menu = document.querySelector("#menu");
let categoriesDiv = document.querySelector("#categories");
let spa = document.querySelector("#spa");
let spaValueDisplay = document.querySelector("#spaValue");
let nuts = document.querySelector("#nuts");
let veg = document.querySelector("#veg");
let filter = document.querySelector("#filter");
let reset = document.querySelector("#reset");

let products = [];


fetch("https://restaurant.stepprojects.ge/api/Categories/GetAll")
  .then((res) => res.json())
  .then((data) => {
    categoriesDiv.innerHTML = `<a href="#" onclick="displayProducts(products); return false;" class="category-btn">All</a>`;
    data.forEach((cat) => {
      categoriesDiv.innerHTML += `
        <a href="#" onclick="filterCategory(${cat.id}); return false;" class="category-btn">${cat.name}</a>
      `;
    });
  });


fetch("https://restaurant.stepprojects.ge/api/Products/GetAll")
  .then((resp) => resp.json())
  .then((data) => {
    products = data;
    displayProducts(products);
  });


spa.addEventListener("input", () => {
  spaValueDisplay.innerText = spa.value;
});


function filterCategory(id) {
  let filtered = products.filter((p) => p.categoryId == id);
  displayProducts(filtered);
}

reset.addEventListener("click", () => {
  displayProducts(products);
  nuts.checked = false;
  veg.checked = false;
  spa.value = 0;
  spaValueDisplay.innerText = 0;
});


filter.addEventListener("click", () => {
 
  let spiceVal = parseInt(spa.value); 
  let hasNuts = nuts.checked;
  let isVeg = veg.checked;

  let filtered = products.filter((p) => {

    if (p.spiciness !== spiceVal) return false; 
    
    if (hasNuts && !p.nuts) return false;
    if (isVeg && !p.vegeterian) return false;
    
    return true;
  });

  displayProducts(filtered);
});


function displayProducts(arr) {
  menu.innerHTML = "";
  
  arr.forEach((el) => {
    let currentQuantity = 1;

    let card = document.createElement("div");
    card.className = "product-card";

   
    card.innerHTML = `
      <img src="${el.image}" class="product-img">
      <h3 class="product-name">${el.name}</h3>
      <p class="product-price">${el.price} ₾</p>
      <p class="product-info">Spiciness: ${el.spiciness} | Nuts: ${el.nuts ? "Yes" : "No"} | Veg: ${el.vegeterian ? "Yes" : "No"}</p>
      
      <div class="quantity-box">
        <button class="qty-btn minus-btn">-</button>
        <span class="qty-number">${currentQuantity}</span>
        <button class="qty-btn plus-btn">+</button>
      </div>
      
      <button class="add-btn">Add To Cart</button>
    `;

  
    let minusBtn = card.querySelector(".minus-btn");
    let plusBtn = card.querySelector(".plus-btn");
    let qtyNumber = card.querySelector(".qty-number");
    let addBtn = card.querySelector(".add-btn");

  
    minusBtn.addEventListener("click", () => {
      if (currentQuantity > 1) {
        currentQuantity--;
        qtyNumber.innerText = currentQuantity;
      }
    });

   
    plusBtn.addEventListener("click", () => {
      currentQuantity++;
      qtyNumber.innerText = currentQuantity;
    });

   
    addBtn.addEventListener("click", () => {
      fetch("https://restaurant.stepprojects.ge/api/Baskets/AddToBasket", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "accept": "*/*"
        },
        body: JSON.stringify({
          quantity: currentQuantity,
          price: el.price,
          productId: el.id
        }),
      })
      .then((resp) => {
        if (resp.ok) {
          alert("Product added to cart!");
          currentQuantity = 1;
          qtyNumber.innerText = currentQuantity;
        } else {
          alert("Error adding product.");
        }
      });
    });

    menu.appendChild(card);
  });
}