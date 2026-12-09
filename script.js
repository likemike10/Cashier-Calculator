
// Store products and shopping cart items
let products = [];
let cart = [];

// Get Admin HTML elements
const productName = document.getElementById("productName");
const productPrice = document.getElementById("productPrice");
const adminProducts = document.getElementById("adminProducts");
const checkoutProducts = document.getElementById("checkoutProducts");
const adminMessage = document.getElementById("adminMessage");

// Add a new product
document.getElementById("addProduct").addEventListener("click", function () {

    let name = productName.value.trim();

    // Check if the product name is empty
    if (name === "") {
        adminMessage.textContent = "Please enter a product name.";
        adminMessage.style.color = "red";
        return;
    }

    // Check for duplicate products
    let exists = products.some(function (product) {
        return product.name.toLowerCase() === name.toLowerCase();
    });

    if (exists) {
        adminMessage.textContent = "This product already exists.";
        adminMessage.style.color = "red";
        return;
    }

    // Add product to the array
    products.push({
        name: name,
        price: 0
    });

    productName.value = "";

    updateProductLists();

    adminMessage.textContent = name + " added successfully!";
    adminMessage.style.color = "green";
});

// Set the price of an existing product
document.getElementById("setPrice").addEventListener("click", function () {

    let index = adminProducts.value;
    let price = Number(productPrice.value);

    // Validate selected product
    if (index === "") {
        adminMessage.textContent = "Please select a product.";
        adminMessage.style.color = "red";
        return;
    }

    // Validate price
    if (productPrice.value.trim() === "" ||
        !Number.isFinite(price) || price <= 0) {

        adminMessage.textContent = "Please enter a valid price.";
        adminMessage.style.color = "red";
        return;
    }

    // Update the product price
    products[index].price = Math.round(price * 100) / 100;

    adminMessage.textContent =
        "Price updated for " + products[index].name;

    adminMessage.style.color = "green";

    productPrice.value = "";

    updateProductLists();
});

// Update both product dropdown menus
function updateProductLists() {

    adminProducts.innerHTML =
        '<option value="">Select a product</option>';

    checkoutProducts.innerHTML =
        '<option value="">Select a product</option>';

    for (let i = 0; i < products.length; i++) {

        let adminOption = document.createElement("option");

        adminOption.value = i;
        adminOption.textContent = products[i].name;

        adminProducts.appendChild(adminOption);

        let checkoutOption = document.createElement("option");

        checkoutOption.value = i;

        checkoutOption.textContent =
            products[i].name + " - $" +
            products[i].price.toFixed(2);

        checkoutProducts.appendChild(checkoutOption);
    }
}

// Checkout HTML elements
const units = document.getElementById("units");
const cartItems = document.getElementById("cartItems");
const checkoutMessage = document.getElementById("checkoutMessage");
const receiptContent = document.getElementById("receiptContent");

let transactionPaid = false;

// Numeric keypad functionality
const numberButtons = document.querySelectorAll(".number");

numberButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        units.value = button.textContent;
    });
});

// Add selected product to shopping cart
document.getElementById("addToCart").addEventListener("click", function () {

    let index = checkoutProducts.value;
    let quantity = Number(units.value);

    // Check if the transaction is already paid
    if (transactionPaid) {
        checkoutMessage.textContent = "Please start a new transaction.";
        checkoutMessage.style.color = "red";
        return;
    }

    // Check if a product is selected
    if (index === "") {
        checkoutMessage.textContent = "Please select a product.";
        checkoutMessage.style.color = "red";
        return;
    }

    // Check if a valid quantity is selected
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 9) {
        checkoutMessage.textContent = "Please select between 1 and 9 units.";
        checkoutMessage.style.color = "red";
        return;
    }

    let product = products[index];

    // Check if the product has a valid price
    if (product.price <= 0) {
        checkoutMessage.textContent = "Please set the product price first.";
        checkoutMessage.style.color = "red";
        return;
    }

    // Check whether the product is already in the cart
    let existingItem = cart.find(function (item) {
        return item.name === product.name;
    });

    if (existingItem) {

        // Prevent purchasing more than 9 units
        if (existingItem.quantity + quantity > 9) {
            checkoutMessage.textContent =
                "Maximum 9 units per product.";
            checkoutMessage.style.color = "red";
            return;
        }

        existingItem.quantity += quantity;

    } else {

        // Add a new item to the cart
        cart.push({
            name: product.name,
            price: product.price,
            quantity: quantity
        });
    }

    updateCart();

    checkoutMessage.textContent =
        product.name + " added to cart.";

    checkoutMessage.style.color = "green";

    units.value = "";
    checkoutProducts.value = "";
});

// Display shopping cart items
function updateCart() {

    cartItems.innerHTML = "";

    for (let i = 0; i < cart.length; i++) {

        let item = cart[i];
        let total = item.price * item.quantity;

        let listItem = document.createElement("li");

        listItem.textContent =
            item.name + " x " + item.quantity +
            " - $" + total.toFixed(2);

        cartItems.appendChild(listItem);
    }
}

// Start a new transaction
document.getElementById("newTransaction").addEventListener("click", function () {

    cart = [];
    transactionPaid = false;

    units.value = "";
    checkoutProducts.value = "";
    checkoutMessage.textContent = "";

    receiptContent.innerHTML =
        "<p>No completed transaction.</p>";

    updateCart();
});

// Process payment and generate receipt
document.getElementById("pay").addEventListener("click", function () {

    // Prevent duplicate payments
    if (transactionPaid) {
        checkoutMessage.textContent =
            "Transaction already paid. Start a new transaction.";
        checkoutMessage.style.color = "red";
        return;
    }

    // Check if the cart is empty
    if (cart.length === 0) {
        checkoutMessage.textContent = "Your shopping cart is empty.";
        checkoutMessage.style.color = "red";
        return;
    }

    let subtotal = 0;

    // Get current date and time
    let now = new Date();

    // Clear previous receipt
    receiptContent.innerHTML = "";

    // Display date and time
    let date = document.createElement("p");
    date.textContent = "Date: " + now.toLocaleDateString();
    receiptContent.appendChild(date);

    let time = document.createElement("p");
    time.textContent = "Time: " + now.toLocaleTimeString();
    receiptContent.appendChild(time);

    // Create receipt table
    let table = document.createElement("table");

    table.innerHTML = `
        <thead>
            <tr>
                <th>Product</th>
                <th>Unit Price</th>
                <th>Units</th>
                <th>Total</th>
            </tr>
        </thead>
    `;

    let tableBody = document.createElement("tbody");

    // Display each purchased product
    for (let i = 0; i < cart.length; i++) {

        let item = cart[i];

        let itemTotal = Math.round(item.price * 100)
                        * item.quantity;

        subtotal += itemTotal;

        let row = document.createElement("tr");

        let values = [
            item.name,
            "$" + item.price.toFixed(2),
            item.quantity,
            "$" + (itemTotal / 100).toFixed(2)
        ];

        for (let j = 0; j < values.length; j++) {
            let cell = document.createElement("td");
            cell.textContent = values[j];
            row.appendChild(cell);
        }

        tableBody.appendChild(row);
    }

    table.appendChild(tableBody);
    receiptContent.appendChild(table);

    // Calculate 5% tax and grand total in cents
    let tax = Math.round(subtotal * 0.05);
    let grandTotal = subtotal + tax;

    // Display receipt totals
    let totals = document.createElement("div");

    totals.innerHTML = `
        <hr>
        <p>Subtotal: $${(subtotal / 100).toFixed(2)}</p>
        <p>Tax (5%): $${(tax / 100).toFixed(2)}</p>
        <hr>
        <p class="grand-total">
            Grand Total: $${(grandTotal / 100).toFixed(2)}
        </p>
        <hr>
        <p style="text-align: center;">
            Thank you for shopping!
        </p>
    `;

    receiptContent.appendChild(totals);

    // Mark transaction as paid
    transactionPaid = true;

    checkoutMessage.textContent = "Payment successful!";
    checkoutMessage.style.color = "green";
});
