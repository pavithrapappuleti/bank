
// Get HTML elements
const customerForm = document.getElementById("customerForm");
const customerTable = document.getElementById("customerTable");
const searchInput = document.getElementById("searchInput");

let customers = JSON.parse(localStorage.getItem("customers")) || [];

// Save customer data in browser storage
function saveData() {
    localStorage.setItem("customers", JSON.stringify(customers));
}

// Display customers in table
function displayCustomers(data = customers) {
    customerTable.innerHTML = "";

    document.getElementById("emptyMessage").style.display =
        data.length === 0 ? "block" : "none";

    data.forEach((customer) => {
        const index = customers.indexOf(customer);

        const row = document.createElement("tr");

        const values = [
            customer.account,
            customer.name,
            customer.email,
            customer.phone,
            customer.accountType,
            "₹" + Number(customer.balance).toLocaleString("en-IN"),
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const statusCell = document.createElement("td");
        const statusBadge = document.createElement("span");
        statusBadge.className = "status " + customer.status;
        statusBadge.textContent = customer.status;
        statusCell.appendChild(statusBadge);
        row.appendChild(statusCell);

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.className = "edit-btn";
        editButton.textContent = "Edit";
        editButton.onclick = () => editCustomer(index);

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteCustomer(index);

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        customerTable.appendChild(row);
    });

    updateDashboard();
}

// Add or update customer
customerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const editIndex = document.getElementById("editIndex").value;

    const customer = {
        name: document.getElementById("name").value.trim(),
        account: document.getElementById("account").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        dob: document.getElementById("dob").value,
        gender: document.getElementById("gender").value,
        accountType: document.getElementById("accountType").value,
        balance: Number(document.getElementById("balance").value),
        address: document.getElementById("address").value.trim(),
        status: document.getElementById("status").value
    };

    if (customer.balance < 0 || !Number.isFinite(customer.balance)) {
        alert("Please enter a valid balance.");
        return;
    }

    // Check duplicate account number
    const duplicate = customers.some((c, i) =>
        c.account.toLowerCase() === customer.account.toLowerCase() &&
        i !== (editIndex === "" ? -1 : Number(editIndex))
    );

    if (duplicate) {
        alert("This account number already exists!");
        return;
    }

    if (editIndex === "") {
        // CREATE operation
        customers.push(customer);
        alert("Customer added successfully!");
    } else {
        // UPDATE operation
        customers[Number(editIndex)] = customer;
        alert("Customer details updated successfully!");
    }

    saveData();
    displayCustomers();
    resetForm();
});

// Edit customer
function editCustomer(index) {
    const customer = customers[index];

    document.getElementById("name").value = customer.name;
    document.getElementById("account").value = customer.account;
    document.getElementById("email").value = customer.email;
    document.getElementById("phone").value = customer.phone;
    document.getElementById("dob").value = customer.dob;
    document.getElementById("gender").value = customer.gender;
    document.getElementById("accountType").value = customer.accountType;
    document.getElementById("balance").value = customer.balance;
    document.getElementById("address").value = customer.address;
    document.getElementById("status").value = customer.status;

    document.getElementById("editIndex").value = index;

    document.getElementById("formTitle").textContent =
        "Update Customer Details";

    document.getElementById("submitBtn").textContent =
        "Update Customer";

    document.getElementById("addCustomer").scrollIntoView({
        behavior: "smooth"
    });
}

// Delete customer
function deleteCustomer(index) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this customer?"
    );

    if (confirmDelete) {
        customers.splice(index, 1);

        saveData();
        displayCustomers();

        alert("Customer deleted successfully!");
    }
}

// Clear form
function resetForm() {
    customerForm.reset();

    document.getElementById("editIndex").value = "";
    document.getElementById("formTitle").textContent =
        "Add New Customer";

    document.getElementById("submitBtn").textContent =
        "Add Customer";
}

// Search customers
searchInput.addEventListener("input", function() {
    const searchValue = this.value.toLowerCase();

    const filteredCustomers = customers.filter(customer =>
        customer.name.toLowerCase().includes(searchValue) ||
        customer.account.toLowerCase().includes(searchValue)
    );

    displayCustomers(filteredCustomers);
});

// Update dashboard statistics
function updateDashboard() {
    document.getElementById("totalCustomers").textContent =
        customers.length;

    const activeCount = customers.filter(
        customer => customer.status === "Active"
    ).length;

    document.getElementById("activeAccounts").textContent =
        activeCount;

    const total = customers.reduce(
        (sum, customer) => sum + Number(customer.balance), 0
    );

    document.getElementById("totalBalance").textContent =
        "₹" + total.toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
}

// Load existing customer data when page opens
displayCustomers();
