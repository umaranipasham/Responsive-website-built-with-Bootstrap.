// buggy.js

const form = document.getElementById('expense-form');
const list = document.getElementById('expense-list');
const totalDisplay = document.getElementById('total');

let expenses = [];
expenses = JSON.parse(localStorage.getItem('expenses')) || [];

function saveExpenses() {
  localStorage.setItem('expenses', JSON.stringify(expenses));
}

function calculateTotal() {
  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  totalDisplay.textContent = total;
  
}

function createExpenseItem(expense, index) {
  const li = document.createElement('li');
  li.innerText = `${expense.description} - ${expense.catagory} - ₹${expense.amount}`;


  // Delete Button
  const deleteBtn = document.createElement('button');
  console.log(deleteBtn)
   deleteBtn.addEventListener("click", () =>{
    expenses = expenses.filter( (d) => d.id !== expense.id)
    saveExpenses();
    renderExpenses();
   })
  deleteBtn.innerText = 'Delete';
  deleteBtn.classList.add('delete-btn');
  li.appendChild(deleteBtn);
  list.appendChild(li);
  console.log("list")
  console.log(expenses)
}

function renderExpenses() {
    list.innerHTML=""
  expenses.forEach((exp, idx) => createExpenseItem(exp, idx));
  calculateTotal();
}


form.addEventListener('submit', function (e) {
  e.preventDefault();
 // expense.innerHTML=""
  const description = document.getElementById('description').value;

  const amount =  parseFloat(document.getElementById('amount').value);

  const catagory =document.getElementById("category").value;
  /*if(catagory ==="Food" ){
    catagory.classList.add("Food")
   }else if( catagory ==="Transport"){
     catagory.classList.add("Transport")
   }else{
    catagory.classList.add(".Shopping")
   }*/
   const id =Date.now()
  console.log(catagory)

  if (!description || isNaN(amount)) return;

  const expense = { description,catagory, amount,id};
   expense.innerHTML=" "
  expenses.push(expense);
  //expense.innerHTML=" "
  saveExpenses();
renderExpenses();
  form.reset();
});

renderExpenses();//