function Balance({ transactions }) {
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expense;

  return (
    <div className="card">
      <h2>Your Balance: ₹{balance.toFixed(2)}</h2>

      <div className="summary">
        <div className="income-box">
          <h3>Income</h3>
          <p>₹{income.toFixed(2)}</p>
        </div>

        <div className="expense-box">
          <h3>Expenses</h3>
          <p>₹{expense.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
}

export default Balance;
