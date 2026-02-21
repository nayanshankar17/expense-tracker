import { useState } from "react"; 
// useState is a React Hook that allows you to add state (data that changes over time) to functional components.

function App() {
  // STATE
  // expenses = state variable, it stores the current list of expenses
  // setExpenses = function that updates the expenses state

  // id, title, amount, date are properties of each expense object (like a struct in C++).
  const [expenses, setExpenses] = useState([
    { id: 1, title: "sabzi", amount: 50, date: "2023-02-12" },
    { id: 2, title: "roti", amount: 20, date: "2023-02-13" },
    { id: 3, title: "doodh", amount: 30, date: "2023-02-14" },
    { id: 4, title: "chawal", amount: 40, date: "2023-02-15" },
  ]);

  const [title, setTitle] = useState("");
  // title = current value (initially empty)
  // setTitle() = update function

  const [amount, setAmount] = useState("");
  // amount = current value (initially empty)
  // setAmount() = update function

  const [date, setDate] = useState("");
  // date = current value (initially empty)
  // setDate() = update function

  function handleAddExpense(e) {
    e.preventDefault(); // Prevents page reload

    if (!title || !amount || !date) return; // If any field is empty, do nothing

    const newExpense = {
      id: Date.now(),              // generating unique id using timestamp
      title: title,                // or just `title,`
      amount: Number(amount),      // converting string to number
      date: date,                  // or just `date,`
    };

    // Add new expense at the beginning of the array
    setExpenses((prev) => [newExpense, ...prev]);
    // ...prev = spread previous expenses
    // if i use [ ...prev, newExpense ] then new expense will be added at last

    // Clear input fields after adding expense
    setTitle("");
    setAmount("");
    setDate("");
  }

  // Calculate total amount using reduce
  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  // total = final value
  // expenses = array we are iterating over
  // (sum, exp) => sum + exp.amount = add each expense amount to running sum
  // 0 = initial sum value

  // UI
  return (
    <div className="app">
      <h1 className="heading">EXPENSE TRACKER</h1>

        {/* ADD EXPENSE FORM */}
        <form className="card form" onSubmit={handleAddExpense}> {/* onSubmit = “When the form is submitted, do something.” */} 
         
          <h2>ADD EXPENSE</h2>
            
            <div className="field">
              <label>Title</label>
              <input /*This creates a textbox where the user can type*/
                type="text"
                placeholder="e.g. Pizza"
                value={title}
                onChange={(e) => setTitle(e.target.value)} /* onChange = “When the user types something, do something.” e.target.value = current value of the textbox */
              />
            </div>

            <div className="field">
              <label>Amount (₹)</label>
              <input
                type="number"
                placeholder="e.g. 20"
                min="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>

            <div className="field">
              <label>Date</label>
              <input
                type="date" /*calender is added due to this*/
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <button className="btn">Add Expense</button>
        </form>



        {/* EXPENSE LIST */}
        <div className="card">
          <div className="list-header">
            <h2>Your Expenses</h2>
            <div className="total">Total: ₹{total}</div> 
          </div>
          {/*total: it is a var where we stored the total value*/}

          {/*map() is a JavaScript array method used to loop through each element*/}
          {/*key is a special React property (NOT HTML). It helps React identify each item in a list. we have used id because it is unique for every entry*/}
          {expenses.map((expense) => (   
            <div key={expense.id} className="expense-item"> 
              <div>
                <div className="expense-title">{expense.title}</div>
                <div className="expense-date">{expense.date}</div>
              </div>
              <div className="expense-amount">₹{expense.amount}</div>
            </div>
          ))}
        </div>



    </div>
  );
}
export default App; {/*like endmodule in verilog*/}
// to run the code: npm run dev
// to end simulation: ctrl + c 