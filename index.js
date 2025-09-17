document.addEventListener("DOMContentLoaded", () => {
  const products = [
    { id: 1, name: "Product-1", price: 250 },

    { id: 2, name: "Product-2", price: 380 },

    { id: 3, name: "Product-3", price: 897 },
  ];

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const productList = document.querySelector("#product-list");
  const cartItems = document.querySelector("#cart-items");
  const emptyCart = document.querySelector("#empty-cart");
  const cartTotal = document.querySelector("#cart-total");
  const totalPrice = document.querySelector("#total-price");
  const checkOutBtn = document.querySelector("#checkout-btn");

  products.forEach((product) => {
    const productDiv = document.createElement("div");
    productDiv.classList.add(
      "flex",
      "justify-around",
      "mt-5",
      "bg-black",
      "items-center",
      "p-5",
      "rounded-md",
      "font-bold"
    );
    // data-id="${product.id}

    productDiv.innerHTML = `
    <h1 >${product.name}</h1>
    <p>$${product.price}</p>
    <button id="${product.id}"  class="cursor-pointer bg-purple-600 p-2 rounded-md font-bold">
      Add to cart
    </button>
  `;

    productList.appendChild(productDiv);
  });

  productList.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      let P_id = e.target.getAttribute("id");
      P_id = parseInt(P_id);

      let product = products.find((p) => p.id === P_id);
      //   console.log(prouduct);

      addToCart(product);
    }
  });

  //add to cart function

  function addToCart(product) {
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    // console.log(cart);
    renderCart();
  }

  function renderCart() {
    let total = 0;
    cartItems.innerHTML = "";
    if (cart.length) {
      emptyCart.classList.add("hidden");
      cartTotal.classList.remove("hidden");
      cartItems.classList.remove("hidden");

      for (let i = 0; i < cart.length; i++) {
        let price = cart[i].price;
        total += cart[i].price;
        let cartItem = document.createElement("li");
        cartItem.classList.add(
          "bg-black",
          "p-5",
          "mt-5",
          "rounded-md",
          "flex",
          "items-center",
          "justify-around"
        );

        cartItem.innerHTML = `
       <h1 class = "mt-2 font-bold"> ${cart[i].name} - $${cart[i].price}</h1>
       <button class = "bg-red-700 rounded-sm cursor-pointer p-1 mt-2">Remove </button>
        `;
        cartItems.appendChild(cartItem);

        let dltBtn = cartItem.querySelector("button");

        dltBtn.addEventListener("click", () => {
          cart = cart.filter((c) => c.id !== cart[i].id);
          localStorage.setItem("cart", JSON.stringify(cart));
          total -= price;
          cartItem.remove();
          renderCart();
        });

        totalPrice.textContent = total;
      }
    } else {
      emptyCart.classList.remove("hidden");
      cartItems.classList.add("hidden");
      cartTotal.classList.add("hidden");
    }
  }

  checkOutBtn.addEventListener("click", () => {
    alert("Check out Successfully");
    cart = [];
    localStorage.removeItem("cart");
    renderCart();
  });
  renderCart();
});
