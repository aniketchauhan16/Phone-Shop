// If you actually need products inside the cart (to show name/price), keep this.
// Make sure the file is named "products.js".
import products from "./products.js";

const cart = () => {
	const iconCart = document.querySelector(".icon-cart");
	const closeBtn = document.querySelector(".cartTab .close");
	const body = document.body;

	// this 'cartItems' array stores items in the cart
	let cartItems = [];

	if (!iconCart || !closeBtn) return;

	// Open/close cart
	iconCart.addEventListener("click", () => {
		body.classList.toggle("activeTabCart");
	});

	closeBtn.addEventListener("click", () => {
		body.classList.toggle("activeTabCart");
	});

	// Helper: add/update product in cart
	const setProductInCart = (idProduct, quantity, position) => {
		if (quantity > 0) {
			if (position < 0) {
				cartItems.push({
					product_id: idProduct,
					quantity: quantity,
				});
			} else {
				cartItems[position].quantity = quantity;
			}
		} else if (position >= 0) {
			// remove if quantity becomes 0
			cartItems.splice(position, 1);
		}

		refreshCartHTML();
	};

	// Helper: re-render cart HTML + total quantity
	const refreshCartHTML = () => {
		const listHTML = document.querySelector(".listCart");
		const totalHTML = document.querySelector(".icon-cart span");

		if (!listHTML || !totalHTML) return;

		listHTML.innerHTML = "";
		let totalQuantity = 0;

		cartItems.forEach((item) => {
			totalQuantity += item.quantity;

			const product = products.find(
				(p) => String(p.id) === String(item.product_id)
			);
			if (!product) return;

			const cartItemDiv = document.createElement("div");
			cartItemDiv.classList.add("cart-item");
			cartItemDiv.innerHTML = `
        <div class="name">${product.name}</div>
        <div class="quantity">x${item.quantity}</div>
        <div class="price">$${product.price}</div>
      `;
			listHTML.appendChild(cartItemDiv);
		});

		totalHTML.innerText = totalQuantity;
	};

	// Global click handler just for addCart buttons
	document.addEventListener("click", (event) => {
		const buttonClick = event.target;

		if (!buttonClick.classList.contains("addCart")) return;

		const idProduct = buttonClick.dataset.id;
		if (!idProduct) return;

		const position = cartItems.findIndex(
			(value) => String(value.product_id) === String(idProduct)
		);
		let quantity = position < 0 ? 0 : cartItems[position].quantity;

		quantity++;
		setProductInCart(idProduct, quantity, position);
	});
};

export default cart;
