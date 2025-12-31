const wrapper = document.querySelector(".sliderWrapper");
const menuItems = document.querySelectorAll(".menuItem");

// Products array
const products = [
  {
    id: 1,
    title: "Air Force",
    price: 119,
    colors: [
      { code: "black", img: "./img/air.png" },
      { code: "darkblue", img: "./img/air2.png" },
    ],
  },
  {
    id: 2,
    title: "Air Jordan",
    price: 149,
    colors: [
      { code: "lightgray", img: "./img/jordan.png" },
      { code: "green", img: "./img/jordan2.png" },
    ],
  },
  {
    id: 3,
    title: "Blazer",
    price: 109,
    colors: [
      { code: "lightgray", img: "./img/blazer.png" },
      { code: "green", img: "./img/blazer2.png" },
    ],
  },
  {
    id: 4,
    title: "Crater",
    price: 129,
    colors: [
      { code: "black", img: "./img/crater.png" },
    ],
  },
  {
    id: 5,
    title: "Hippie",
    price: 99,
    colors: [
      { code: "gray", img: "./img/hippie.png" },
      { code: "black", img: "./img/hippie2.png" },
    ],
  },
];

// Initial setup
let choosenProduct = products[0];
const currentProductImg = document.querySelector(".productImg");
const currentProductTitle = document.querySelector(".productTitle");
const currentProductPrice = document.querySelector(".productPrice");
const currentProductColors = document.querySelectorAll(".color");
const currentProductSizes = document.querySelectorAll(".size");
const productButton = document.querySelector(".productButton");
const payment = document.querySelector(".payment");
const close = document.querySelector(".close");

// Slider navigation
menuItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    wrapper.style.transform = `translateX(${-100 * index}vw)`;
    choosenProduct = products[index];
    currentProductTitle.textContent = choosenProduct.title;
    currentProductPrice.textContent = "$" + choosenProduct.price;
    currentProductImg.src = choosenProduct.colors[0].img;

    currentProductColors.forEach((color, index) => {
      if (choosenProduct.colors[index]) {
        color.style.backgroundColor = choosenProduct.colors[index].code;
        color.style.display = "inline-block";
      } else {
        color.style.display = "none";
      }
    });
  });
});

// Change product image on color click
currentProductColors.forEach((color, index) => {
  color.addEventListener("click", () => {
    currentProductImg.src = choosenProduct.colors[index].img;
  });
});

// Size selection
currentProductSizes.forEach((size) => {
  size.addEventListener("click", () => {
    currentProductSizes.forEach((s) => {
      s.style.backgroundColor = "white";
      s.style.color = "black";
    });
    size.style.backgroundColor = "black";
    size.style.color = "white";
  });
});

// Check login status
const isLoggedIn = sessionStorage.getItem('loggedIn') === 'true';

// Buy Now logic
productButton.addEventListener("click", () => {
  if (!isLoggedIn) {
    sessionStorage.setItem("buyNowRedirect", "true");
    alert("Please log in to continue.");
    window.location.href = "login.html";
    return;
  }
  payment.style.display = "flex";
});

// Close payment modal
close.addEventListener("click", () => {
  payment.style.display = "none";
});

// Checkout button adds item to cart
const checkoutButton = document.querySelector(".payButton");

checkoutButton.addEventListener("click", () => {
  addToCart(choosenProduct);
});

// Add to cart logic
function addToCart(product) {
  alert(`"${product.title}" has been added to the cart!`);
  updateCartSidebar(product);
}

function updateCartSidebar(product) {
  const cartItemsContainer = document.getElementById('cartItemsContainer');
  const cartItem = document.createElement('div');
  cartItem.classList.add('cart-item');

  cartItem.innerHTML = `
    <img src="${product.colors[0].img}" alt="${product.title}">
    <div>
      <h3>${product.title}</h3>
      <p>Price: $${product.price}</p>
      <button class="remove-cart-item">Delete</button>
    </div>
  `;

  cartItemsContainer.appendChild(cartItem);

  cartItem.querySelector(".remove-cart-item").addEventListener("click", () => {
    cartItem.remove();
  });
}

// Toggle cart sidebar
document.getElementById('cartIcon').addEventListener('click', function () {
  const sidebar = document.getElementById('cartSidebar');
  sidebar.style.right = sidebar.style.right === '0px' ? '-300px' : '0px';
});

document.getElementById('closeCartSidebar').addEventListener('click', function () {
  document.getElementById('cartSidebar').style.right = '-300px';
});

// Hide login button if already logged in
document.addEventListener('DOMContentLoaded', () => {
  if (!isLoggedIn) {
    const cartButtons = document.querySelectorAll('.add-to-cart, .buy-now');
    cartButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        e.preventDefault();
        alert("Please log in to add items to your cart or buy.");
        window.location.href = "login.html";
      });
    });
  } else {
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) loginBtn.style.display = 'none';

    // If redirected from login page for buy now
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('buyNow') === 'true') {
      payment.style.display = "flex";
    }
  }
});
document.addEventListener('DOMContentLoaded', () => {
  const isLoggedIn = sessionStorage.getItem('loggedIn') === 'true';
  const loginBtn = document.getElementById('loginBtn');

  if (isLoggedIn && loginBtn) {
    loginBtn.style.display = 'none';
  }
});
