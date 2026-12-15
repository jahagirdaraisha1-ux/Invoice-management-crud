const cl = console.log;
const invoiceForm = document.getElementById('invoiceForm');
const invoiceNumberControl = document.getElementById('invoiceNumber');
const customerNameControl = document.getElementById('customerName');
const invoiceDateControl = document.getElementById('invoiceDate');
const dueDateControl = document.getElementById('dueDate');
const amountControl = document.getElementById('amount');
const paymentStatusControl = document.getElementById('paymentStatus');
const addInvoiceBtn = document.getElementById('addInvoiceBtn');
const updateInvoiceBtn = document.getElementById('updateInvoiceBtn')
const invoiceContainer = document.getElementById('invoiceContainer');

// Get Data From Local Storage
let invoiceArr = [
        {
        invoiceId: '101',
        invoiceNumber: 'INV001',
        customerName: 'Rahul Sharma',
        invoiceDate: '2026-12-01',
        dueDate: '2026-12-15',
        amount: '5000',
        paymentStatus: 'Paid'
    },
    {
        invoiceId: '102',
        invoiceNumber: 'INV002',
        customerName: 'Priya Patil',
        invoiceDate: '2026-12-03',
        dueDate: '2026-12-18',
        amount: '7500',
        paymentStatus: 'Pending'
    },
    {
        invoiceId: '103',
        invoiceNumber: 'INV003',
        customerName: 'Amit Kumar',
        invoiceDate: '2026-12-05',
        dueDate: '2026-12-20',
        amount: '3500',
        paymentStatus: 'Paid'
    }

];

let editId = null;

if (localStorage.getItem('invoiceArr')){
    invoiceArr = JSON.parse(localStorage.getItem('invoiceArr'));
}

// Save Data
function saveData  ()  {
    localStorage.setItem('invoiceArr', JSON.stringify(invoiceArr));
};

// Create Table
function createTable  (arr)  {

    let result = '';

    arr.forEach((invoice, index) => {

        result += `
            <tr>
                <td>${index + 1}</td>
                <td>${invoice.invoiceNumber}</td>
                <td>${invoice.customerName}</td>
                <td>${invoice.invoiceDate}</td>
                <td>${invoice.dueDate}</td>
                <td>₹${invoice.amount}</td>
                <td>${invoice.paymentStatus}</td>
                <td>
                    <button class="btn btn-sm btn-info"
                        onclick="onEdit('${invoice.invoiceId}')">
                        Edit
                    </button>

                    <button class="btn btn-sm btn-danger"
                        onclick="onRemove('${invoice.invoiceId}')">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    });

    invoiceContainer.innerHTML = result;
};
createTable(invoiceArr);

// Add Functionality

function onInvoiceAdd  (eve)  {

    eve.preventDefault();

    let invoiceObj = {
        invoiceNumber: invoiceNumberControl.value,
        customerName: customerNameControl.value,
        invoiceDate: invoiceDateControl.value,
        dueDate: dueDateControl.value,
        amount: amountControl.value,
        paymentStatus: paymentStatusControl.value,
        invoiceId:crypto.randomUUID()
        
    };

    invoiceArr.push(invoiceObj);

    localStorage.setItem('invoiceArr',JSON.stringify(invoiceArr));

    createTable(invoiceArr);

    invoiceForm.reset();

    Swal.fire ({
        title:'Invoice Added Successfully!',
        icon:'success',
        timer:3000
    });
};

// Edit Functionality

function onEdit  (id)  {
    let Edit_OBJ = invoiceArr.find(invoice => invoice.invoiceId === id);
    if(!Edit_OBJ){
        console.log('invoice not found!');
            return;
    }
    invoiceNumberControl.value = Edit_OBJ.invoiceNumber;
    customerNameControl.value = Edit_OBJ.customerName;
    invoiceDateControl.value = Edit_OBJ.invoiceDate;
    dueDateControl.value = Edit_OBJ.dueDate;
    amountControl.value = Edit_OBJ.amount;
    paymentStatusControl.value = Edit_OBJ.paymentStatus;
     
    invoiceForm.setAttribute('edit-id',id);
    editId = id;
    addInvoiceBtn.classList.add('d-none');
    updateInvoiceBtn.classList.remove('d-none');

};

// Update Functionality

function onInvoiceUpdate  ()  {

    let findIndex = invoiceArr.findIndex(invoice => invoice.invoiceId === editId);

    if (findIndex === -1) return;

    invoiceArr[findIndex] = {
        ...invoiceArr[findIndex],
        invoiceNumber: invoiceNumberControl.value,
        customerName: customerNameControl.value,
        invoiceDate: invoiceDateControl.value,
        dueDate: dueDateControl.value,
        amount: amountControl.value,
        paymentStatus: paymentStatusControl.value
    };

    saveData();

    createTable(invoiceArr);

    invoiceForm.reset();

    editId = null;

    addInvoiceBtn.classList.remove('d-none');
    updateInvoiceBtn.classList.add('d-none');

    Swal.fire('Updated!', 'Invoice Updated Successfully!', 'success');
};

// Remove Functionality
function onRemove  (id)  {

    Swal.fire({
        title: 'Are you sure?',
        text: 'You want to delete this invoice?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes, Delete'
    }).then((result) => {

        if (result.isConfirmed) {

            invoiceArr = invoiceArr.filter(invoice => invoice.invoiceId !== id);

            saveData();

            createTable(invoiceArr);

            Swal.fire('Deleted!', 'Invoice Deleted Successfully!', 'success');
        }

    });
};

// Event Listeners
invoiceForm.addEventListener('submit', onInvoiceAdd);
updateInvoiceBtn.addEventListener('click', onInvoiceUpdate);
