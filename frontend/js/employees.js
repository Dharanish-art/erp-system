async function getEmployees(){

    const response =
        await fetch("http://127.0.0.1:8000/employees");

    const data =
        await response.json();

    renderEmployees(data);
}


function renderEmployees(data){

    let rows = "";

    data.forEach(employee => {

        rows += `
            <tr>

                <td>${employee.id}</td>

                <td>${employee.name}</td>

                <td>${employee.email}</td>

                <td>${employee.department}</td>

                <td>${employee.salary}</td>

                <td>

                    <button onclick="editEmployee(
                        ${employee.id},
                        '${employee.name}',
                        '${employee.email}',
                        '${employee.department}',
                        ${employee.salary}
                    )">

                        Edit

                    </button>

                    <button onclick="deleteEmployee(${employee.id})">

                        Delete

                    </button>

                </td>

            </tr>
        `;
    });

    document.getElementById(
        "employeeTable"
    ).innerHTML = rows;
}


async function saveEmployee(){

    const employeeId =
        document.getElementById("employee_id").value;

    const employee = {

        name:
            document.getElementById("name").value,

        email:
            document.getElementById("email").value,

        department:
            document.getElementById("department").value,

        salary:
            parseInt(
                document.getElementById("salary").value
            )
    };

    if(employeeId){

        await fetch(
            `http://127.0.0.1:8000/employees/${employeeId}`,
            {
                method:"PUT",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify(employee)
            }
        );
    }

    else{

        await fetch(
            "http://127.0.0.1:8000/employees",
            {
                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify(employee)
            }
        );
    }

    clearForm();

    getEmployees();
}


function editEmployee(
    id,
    name,
    email,
    department,
    salary
){

    document.getElementById(
        "employee_id"
    ).value = id;

    document.getElementById(
        "name"
    ).value = name;

    document.getElementById(
        "email"
    ).value = email;

    document.getElementById(
        "department"
    ).value = department;

    document.getElementById(
        "salary"
    ).value = salary;
}


async function deleteEmployee(id){

    await fetch(
        `http://127.0.0.1:8000/employees/${id}`,
        {
            method:"DELETE"
        }
    );

    getEmployees();
}


async function searchEmployees(){

    const search =
        document.getElementById("search").value;

    const response =
        await fetch(
            `http://127.0.0.1:8000/employees?search=${search}`
        );

    const data =
        await response.json();

    renderEmployees(data);
}


function clearForm(){

    document.getElementById(
        "employee_id"
    ).value = "";

    document.getElementById(
        "name"
    ).value = "";

    document.getElementById(
        "email"
    ).value = "";

    document.getElementById(
        "department"
    ).value = "";

    document.getElementById(
        "salary"
    ).value = "";
}


getEmployees();