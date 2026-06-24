const api = "http://localhost:5281/api";

let cart = [];

function addProduct() {
    const product = {
        productid: parseInt(document.getElementById("id").value),
        productname: document.getElementById("name").value,
        price: parseFloat(document.getElementById("price").value),
        stock: parseInt(document.getElementById("stock").value),
        imageUrl: document.getElementById("image").value
    };

    fetch(`${api}/Admin/AddProduct`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(product)
    })
        .then(response => response.text())
        .then(data => alert(data));
}

function viewProducts() {
    fetch(`${api}/Admin/ViewProducts`)
        .then(response => response.json())
        .then(data => {
            let output = "";

            data.forEach(product => {
                output += `
                <div class="card">
                    <img src="${product.imageUrl}" width="200" height="180" style="object-fit:cover;">
                    <h3>${product.productname}</h3>
                    <p>Price: ₹${product.price}</p>
                    <p>Stock: ${product.stock}</p>

                    
                    <button onclick="deleteProduct(${product.productid})" style="background:#dc2626; color:white; border:none; padding:8px 15px; border-radius:5px; cursor:pointer; margin:5px;">
                        🗑️ Delete
                    </button>
                    <button onclick="editProduct(${product.productid})" style="background:#16a34a; color:white; border:none; padding:8px 15px; border-radius:5px; cursor:pointer; margin:5px;">
                        ✏️ Update
                    </button>
                </div>
                `;
            });

            document.getElementById("products").innerHTML = output;
        });
}

function deleteProduct(id) {
    if (!confirm("Are you sure you want to delete this product?")) return;

    fetch(`${api}/Admin/DeleteProduct/${id}`, {
        method: "DELETE"
    })
        .then(response => response.text())
        .then(data => {
            alert(data);
            viewProducts();
        });
}
function editProduct(id) {

    fetch(`${api}/Admin/ViewProducts`)
        .then(response => response.json())
        .then(products => {
            const product = products.find(p => p.productid === id);
            if (!product) {
                alert("Product not found!");
                return;
            }


            const newName = prompt("Product Name:", product.productname);
            if (newName === null) return;
            const newPrice = prompt("Price:", product.price);
            if (newPrice === null) return;
            const newStock = prompt("Stock:", product.stock);
            if (newStock === null) return;
            const newImage = prompt("Image URL:", product.imageUrl);
            if (newImage === null) return;


            const updatedProduct = {
                productid: id,
                productname: newName,
                price: parseFloat(newPrice),
                stock: parseInt(newStock),
                imageUrl: newImage
            };

            fetch(`${api}/Admin/UpdateProduct`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updatedProduct)
            })
                .then(response => response.text())
                .then(data => {
                    alert(data);
                    viewProducts();
                });
        });
}

function getProducts() {
    fetch(`${api}/Customer/Products`)
        .then(response => response.json())
        .then(data => {

            let output = "";

            data.forEach(product => {

                output += `
                <div class="card">

                <img src="${product.imageUrl}" width="150">

                <h3>${product.productname}</h3>

                <p>Price : ₹${product.price}</p>

                <p>Stock : ${product.stock}</p>

                <button onclick="addToCart(${product.productid},'${product.productname}',${product.price})">
                Add To Cart
                </button>

                </div>
                `;
            });

            document.getElementById("products").innerHTML = output;
        });
}

function addToCart(id, name, price) {
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
    } else {
        cart.push({ id, name, price, quantity: 1 });
    }
    saveCart();
    updateCartCount();
    alert("Added to Cart");
}

function viewCart() {
    let output = "";

    if (cart.length === 0) {
        output = `<p style="text-align:center; font-size:18px; color:#666;">Your cart is empty 🛒</p>`;
    } else {
        cart.forEach((item, index) => {
            output += `
            <div class="card">
                <h3>${item.name}</h3>
                <p>₹${item.price}</p>
                <button onclick="removeFromCart(${index})" style="background:#dc2626; color:white; border:none; padding:5px 12px; border-radius:4px; cursor:pointer;">
                    Remove
                </button>
            </div>
            `;
        });
    }

    document.getElementById("cart").innerHTML = output;
} function viewCustomers() {
    fetch("http://localhost:5281/api/Admin/ViewCustomers")
        .then(response => response.json())
        .then(data => {

            let output = "";

            data.forEach(customer => {

                output += `
            <div class="card">
                <h3>${customer.customerName}</h3>
                <p>${customer.email}</p>
            </div>
            `;
            });

            document.getElementById("customers").innerHTML = output;
        });
}
function searchProducts() {
    let searchText = document.getElementById("search").value.toLowerCase();

    fetch(`${api}/Customer/Products`)
        .then(response => response.json())
        .then(data => {
            let filtered = data.filter(product =>
                product.productname.toLowerCase().includes(searchText)
            );

            let output = "";
            filtered.forEach(product => {
                output += `
                    <div class="card">
                        <img src="${product.imageUrl}" width="150" height="150" style="object-fit:cover;">
                        <h3>${product.productname}</h3>
                        <p>Price: ₹${product.price}</p>
                        <p>Stock: ${product.stock}</p>
                        <button onclick="addToCart(${product.productid}, '${product.productname}', ${product.price})">Add to Cart</button>
                    </div>
                `;
            });

            document.getElementById("products").innerHTML = output;
        });
}
function register() {
    const customer =
    {
        customerName:
            document.getElementById("name").value,

        email:
            document.getElementById("email").value,

        password:
            document.getElementById("password").value
    };

    fetch("http://localhost:5281/api/Account/Register",
        {
            method: "POST",
            headers:
            {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(customer)
        })
        .then(response => response.text())
        .then(data => {
            alert(data);
            window.location = "login.html";
        });
}
function login() {
    const customer =
    {
        email:
            document.getElementById("email").value,

        password:
            document.getElementById("password").value
    };

    fetch("http://localhost:5281/api/Account/Login",
        {
            method: "POST",
            headers:
            {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(customer)
        })
        .then(response => {
            if (response.ok) {
                alert("Login Successful");
                window.location = "customer.html";
            }
            else {
                alert("Invalid Login");
            }
        });
}

window.onload = function () {
    showTab('products');
    getProducts();
};

function showTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(el => el.style.display = 'none');
    document.getElementById(`tab-${tabName}`).style.display = 'block';
    if (tabName === 'cart') viewCart();
}
function showTab(tabName) {

    document.querySelectorAll('.tab-content').forEach(el => el.style.display = 'none');

    document.getElementById(`tab-${tabName}`).style.display = 'block';

}
function showTab(tabName) {

    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));


    const target = document.getElementById(`tab-${tabName}`);
    if (target) target.classList.add('active');

    
    if (tabName === 'cart') {
        viewCart();
    }
    if (tabName === 'products') {
        getProducts();
    }
    if (tabName === 'customers') {
        viewCustomers();
    }
}
function logout() {
    window.location = "index.html";
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    document.getElementById("cart-count").innerText = cart.length;
    updateCartCount();
    viewCart();
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function loadCart() {
    const stored = localStorage.getItem("cart");
    if (stored) {
        cart = JSON.parse(stored);
        updateCartCount();
    }
}
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    const badge = document.getElementById("cart-count");
    if (badge) {
        badge.innerText = totalItems;
    }
}