import { useState } from "react";

function TransactionForm({ addTransaction }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");

  const addIncome = (e) => {
    e.preventDefault();
    if (!description || !amount) return;

    addTransaction({
      id: Date.now(),
      description,
      amount: Number(amount),
      type: "income"
    });

    setDescription("");
    setAmount("");
  };

  const addExpense = (e) => {
    e.preventDefault();
    if (!description || !amount) return;

    addTransaction({
      id: Date.now(),
      description,
      amount: Number(amount),
      type: "expense"
    });

    setDescription("");
    setAmount("");
  };

  return (
    <div className="card">
      <h2>Add New Transaction</h2>

      <input
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={e => setAmount(e.target.value)}
      />

      <div className="btn-group">
        <button className="income-btn" onClick={addIncome}>
          Add Income
        </button>

        <button className="expense-btn" onClick={addExpense}>
          Add Expense
        </button>
      </div>
    </div>
  );
}

export default TransactionForm;
