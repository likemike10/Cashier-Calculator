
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
