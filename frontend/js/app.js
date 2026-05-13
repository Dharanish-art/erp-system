async function loadDashboard(){

    try{

        const employees =
            await fetch("http://127.0.0.1:8000/employees");

        const employeeData =
            await employees.json();


        const products =
            await fetch("http://127.0.0.1:8000/products");

        const productData =
            await products.json();


        const vendors =
            await fetch("http://127.0.0.1:8000/vendors");

        const vendorData =
            await vendors.json();


        document.getElementById(
            "employeeCount"
        ).innerText = employeeData.length;


        document.getElementById(
            "productCount"
        ).innerText = productData.length;


        document.getElementById(
            "vendorCount"
        ).innerText = vendorData.length;

    }

    catch(error){

        console.log(error);
    }
}


loadDashboard();


setInterval(() => {

    loadDashboard();

}, 1000);