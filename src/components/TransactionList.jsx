function TransactionList({ transactions, deleteTransaction }) {
  return (
    <div className="card">
      <h2>Transaction History</h2>

      {transactions.map(t => (
        <div
          key={t.id}
          className={`transaction ${t.type}`}
        >
          <span>
            {t.type === "income" ? "+" : "-"} {t.description}
          </span>

          <span>
            ₹{t.amount}
            <button onClick={() => deleteTransaction(t.id)}>
              🗑
            </button>
          </span>
        </div>
      ))}
    </div>
  );
}

export default TransactionList;
