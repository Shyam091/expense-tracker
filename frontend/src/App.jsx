import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");

  const API = "http://localhost:8080/api/expenses";

  async function fetchExpenses() {
    const response = await fetch(API);
    const data = await response.json();
    setExpenses(data);
  }

  useEffect(() => {
    fetchExpenses();
  }, []);

  async function addExpense(e) {
    e.preventDefault();

    if (!title || !amount || Number(amount) <= 0) return;

    const expense = {
      title,
      amount: Number(amount),
      category
    };

    await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(expense)
    });

    setTitle("");
    setAmount("");
    fetchExpenses();
  }

  async function deleteExpense(id) {
    await fetch(`${API}/${id}`, {
      method: "DELETE"
    });

    fetchExpenses();
  }

  const total = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      <div className="summary">
        <h2>Total Expenses</h2>
        <h1>₹{total.toFixed(2)}</h1>
      </div>

      <form onSubmit={addExpense}>
        <input
          placeholder="Expense title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Food</option>
          <option>Travel</option>
          <option>Shopping</option>
          <option>Education</option>
          <option>Other</option>
        </select>

        <button type="submit">Add Expense</button>
      </form>

      <h2>Recent Expenses</h2>

      {expenses.map((expense) => (
        <div className="expense" key={expense.id}>
          <div>
            <strong>{expense.title}</strong>
            <p>{expense.category}</p>
          </div>

          <div>
            <strong>₹{expense.amount}</strong>
            <button onClick={() => deleteExpense(expense.id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;