async function getVendors(){

    const response =
        await fetch("http://127.0.0.1:8000/vendors");

    const data =
        await response.json();

    renderVendors(data);
}


function renderVendors(data){

    let rows = "";

    data.forEach(vendor => {

        rows += `
            <tr>

                <td>${vendor.id}</td>

                <td>${vendor.vendor_name}</td>

                <td>${vendor.phone}</td>

                <td>${vendor.address}</td>

                <td>

                    <button onclick="editVendor(
                        ${vendor.id},
                        '${vendor.vendor_name}',
                        '${vendor.phone}',
                        '${vendor.address}'
                    )">

                        Edit

                    </button>

                    <button onclick="deleteVendor(${vendor.id})">

                        Delete

                    </button>

                </td>

            </tr>
        `;
    });

    document.getElementById(
        "vendorTable"
    ).innerHTML = rows;
}


async function saveVendor(){

    const vendorId =
        document.getElementById("vendor_id").value;

    const vendor = {

        vendor_name:
            document.getElementById("vendor_name").value,

        phone:
            document.getElementById("phone").value,

        address:
            document.getElementById("address").value
    };

    if(vendorId){

        await fetch(
            `http://127.0.0.1:8000/vendors/${vendorId}`,
            {
                method:"PUT",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify(vendor)
            }
        );
    }

    else{

        await fetch(
            "http://127.0.0.1:8000/vendors",
            {
                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify(vendor)
            }
        );
    }

    clearForm();

    getVendors();
}


function editVendor(
    id,
    vendor_name,
    phone,
    address
){

    document.getElementById(
        "vendor_id"
    ).value = id;

    document.getElementById(
        "vendor_name"
    ).value = vendor_name;

    document.getElementById(
        "phone"
    ).value = phone;

    document.getElementById(
        "address"
    ).value = address;
}


async function deleteVendor(id){

    await fetch(
        `http://127.0.0.1:8000/vendors/${id}`,
        {
            method:"DELETE"
        }
    );

    getVendors();
}


async function searchVendors(){

    const search =
        document.getElementById("search").value;

    const response =
        await fetch(
            `http://127.0.0.1:8000/vendors?search=${search}`
        );

    const data =
        await response.json();

    renderVendors(data);
}


function clearForm(){

    document.getElementById(
        "vendor_id"
    ).value = "";

    document.getElementById(
        "vendor_name"
    ).value = "";

    document.getElementById(
        "phone"
    ).value = "";

    document.getElementById(
        "address"
    ).value = "";
}


getVendors();