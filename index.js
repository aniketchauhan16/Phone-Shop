import cart from "./CART.js";
import products from "./products.js";
let app = document.getElementById("app");
let temporaryContent = document.getElementById("temporaryContent");

// Cart state
let cartItems = [];

const updateCartCount = () => {
	const iconCartSpan = document.querySelector(".icon-cart span");
	if (iconCartSpan) {
		iconCartSpan.textContent = cartItems.length;
	}
};

const renderCartList = () => {
	const listCart = document.querySelector(".listCart");
	if (!listCart) return;
	if (cartItems.length === 0) {
		listCart.innerHTML = "Cart is empty.";
		return;
	}
	listCart.innerHTML = cartItems
		.map((item) => {
			const product = products.find((p) => p.id === item.id);
			return `<div class="cart-item">
			<img src="${product.image}" style="width:40px;height:40px;vertical-align:middle;" />
			<span>${product.name}</span>
			<span> x${item.qty}</span>
		</div>`;
		})
		.join("");
};

const addToCart = (productId) => {
	const existing = cartItems.find((item) => item.id === productId);
	if (existing) {
		existing.qty += 1;
	} else {
		cartItems.push({ id: productId, qty: 1 });
	}
	updateCartCount();
	renderCartList();
};

const loadTemplate = () => {
	fetch("./template.html")
		.then((response) => response.text())
		.then((html) => {
			app.innerHTML = html;
			let contentTab = document.getElementById("contentTab");
			contentTab.innerHTML = temporaryContent.innerHTML;
			temporaryContent.innerHTML = "";
			cart();
			initapp();
			updateCartCount();
			renderCartList();
		});
};
loadTemplate();

const initapp = () => {
	let listProduct = document.querySelector(".listProduct");
	if (!listProduct) return;
	listProduct.innerHTML = "";
	products.forEach((product) => {
		let newProduct = document.createElement("div");
		newProduct.classList.add("item");
		newProduct.innerHTML = `
		<img src="${product.image}"/>
		<h2>${product.name}</h2>
		<div class ="price">$${product.price}</div>
		<button class = "addCart"
		data-id="${product.id}">
		Add To Cart
		</button>
		`;
		listProduct.appendChild(newProduct);
	});
	// Attach event listeners to Add To Cart buttons
	const addCartButtons = document.querySelectorAll(".addCart");
	addCartButtons.forEach((btn) => {
		btn.addEventListener("click", (e) => {
			const id = parseInt(btn.getAttribute("data-id"));
			addToCart(id);
		});
	});
};
