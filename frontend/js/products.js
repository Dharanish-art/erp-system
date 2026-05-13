async function getProducts(){

    const response =
        await fetch("http://127.0.0.1:8000/products");

    const data =
        await response.json();

    renderProducts(data);
}


function renderProducts(data){

    let rows = "";

    data.forEach(product => {

        rows += `
            <tr>

                <td>${product.id}</td>

                <td>${product.product_name}</td>

                <td>${product.stock}</td>

                <td>${product.price}</td>

                <td>${product.category}</td>

                <td>

                    <button onclick="editProduct(
                        ${product.id},
                        '${product.product_name}',
                        ${product.stock},
                        ${product.price},
                        '${product.category}'
                    )">

                        Edit

                    </button>

                    <button onclick="deleteProduct(${product.id})">

                        Delete

                    </button>

                </td>

            </tr>
        `;
    });

    document.getElementById(
        "productTable"
    ).innerHTML = rows;
}


async function saveProduct(){

    const productId =
        document.getElementById("product_id").value;

    const product = {

        product_name:
            document.getElementById("product_name").value,

        stock:
            parseInt(
                document.getElementById("stock").value
            ),

        price:
            parseInt(
                document.getElementById("price").value
            ),

        category:
            document.getElementById("category").value
    };

    if(productId){

        await fetch(
            `http://127.0.0.1:8000/products/${productId}`,
            {
                method:"PUT",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify(product)
            }
        );
    }

    else{

        await fetch(
            "http://127.0.0.1:8000/products",
            {
                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify(product)
            }
        );
    }

    clearForm();

    getProducts();
}


function editProduct(
    id,
    product_name,
    stock,
    price,
    category
){

    document.getElementById(
        "product_id"
    ).value = id;

    document.getElementById(
        "product_name"
    ).value = product_name;

    document.getElementById(
        "stock"
    ).value = stock;

    document.getElementById(
        "price"
    ).value = price;

    document.getElementById(
        "category"
    ).value = category;
}


async function deleteProduct(id){

    await fetch(
        `http://127.0.0.1:8000/products/${id}`,
        {
            method:"DELETE"
        }
    );

    getProducts();
}


async function searchProducts(){

    const search =
        document.getElementById("search").value;

    const response =
        await fetch(
            `http://127.0.0.1:8000/products?search=${search}`
        );

    const data =
        await response.json();

    renderProducts(data);
}


function clearForm(){

    document.getElementById(
        "product_id"
    ).value = "";

    document.getElementById(
        "product_name"
    ).value = "";

    document.getElementById(
        "stock"
    ).value = "";

    document.getElementById(
        "price"
    ).value = "";

    document.getElementById(
        "category"
    ).value = "";
}


getProducts();