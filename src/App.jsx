import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [month, setMonth] = useState("");
  const [salary, setSalary] = useState("");

  const [expenseName, setExpenseName] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [expenses, setExpenses] = useState([]);

  const [savingAmount, setSavingAmount] = useState("");
  const [savings, setSavings] = useState([]);

  // Get stored app data
  const getStoredData = () => {
    return JSON.parse(localStorage.getItem("BudgetApp")) || {
      currentUser: "",
      users: {},
    };
  };

  // Save app data
  const saveAppData = (data) => {
    localStorage.setItem("BudgetApp", JSON.stringify(data));
  };

  // Load current user on start
  useEffect(() => {
    const data = getStoredData();
    if (data.currentUser) {
      setUsername(data.currentUser);
    }
  }, []);

  // Save / Change User
  const handleSaveUser = () => {
    if (!username) return;

    const data = getStoredData();

    if (!data.users[username]) {
      data.users[username] = { months: {} };
    }

    data.currentUser = username;
    saveAppData(data);

    alert("User saved / changed successfully!");

    // Reset month data when user changes
    setMonth("");
    setSalary("");
    setExpenses([]);
    setSavings([]);
  };

  // Load month data when month changes
  useEffect(() => {
    if (!month || !username) return;

    const data = getStoredData();
    const userData = data.users[username];

    if (userData && userData.months[month]) {
      setSalary(userData.months[month].salary);
      setExpenses(userData.months[month].expenses);
      setSavings(userData.months[month].savings);
    } else {
      setSalary("");
      setExpenses([]);
      setSavings([]);
    }
  }, [month, username]);

  // Save month data
  useEffect(() => {
    if (!month || !username) return;

    const data = getStoredData();

    if (!data.users[username]) {
      data.users[username] = { months: {} };
    }

    data.users[username].months[month] = {
      salary,
      expenses,
      savings,
    };

    saveAppData(data);
  }, [salary, expenses, savings, month, username]);

  const addExpense = () => {
    if (!expenseName || !expenseAmount) return;

    setExpenses([
      ...expenses,
      {
        id: Date.now(),
        name: expenseName,
        amount: parseFloat(expenseAmount),
      },
    ]);

    setExpenseName("");
    setExpenseAmount("");
  };

  const addSaving = () => {
    if (!savingAmount) return;

    setSavings([
      ...savings,
      {
        id: Date.now(),
        amount: parseFloat(savingAmount),
      },
    ]);

    setSavingAmount("");
  };

  const totalExpenses = expenses.reduce((a, b) => a + b.amount, 0);
  const totalSavings = savings.reduce((a, b) => a + b.amount, 0);
  const remaining = parseFloat(salary || 0) - totalExpenses - totalSavings;

  return (
    <div className="container">
      <h1>💰 Smart Monthly Budget</h1>

      {/* USER SECTION */}
      <div className="username-section">
        <input
          type="text"
          placeholder="Enter or Change User"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button onClick={handleSaveUser}>
          {getStoredData().currentUser ? "Change User" : "Save User"}
        </button>
      </div>

      {/* MONTH + SALARY */}
      <div className="top-section">
        <input
          type="month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter Monthly Salary"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
        />
      </div>

      <div className="main-layout">
        {/* EXPENSES */}
        <div className="expenses-section">
          <h2>Expenses</h2>

          <input
            type="text"
            placeholder="Expense Name"
            value={expenseName}
            onChange={(e) => setExpenseName(e.target.value)}
          />

          <input
            type="number"
            placeholder="Amount"
            value={expenseAmount}
            onChange={(e) => setExpenseAmount(e.target.value)}
          />

          <button onClick={addExpense}>Add Expense</button>

          <div className="list">
            {expenses.map((item) => (
              <div key={item.id} className="item">
                {item.name} - ₹{item.amount}
              </div>
            ))}
          </div>
        </div>

        {/* SAVINGS */}
        <div className="savings-section">
          <h2>💎 Savings</h2>

          <input
            type="number"
            placeholder="Saving Amount"
            value={savingAmount}
            onChange={(e) => setSavingAmount(e.target.value)}
          />

          <button onClick={addSaving}>Add Saving</button>

          <div className="list">
            {savings.map((item) => (
              <div key={item.id} className="item">
                Saved ₹{item.amount}
              </div>
            ))}
          </div>

          <div className="summary">
            <p>Total Expenses: ₹{totalExpenses}</p>
            <p>Total Savings: ₹{totalSavings}</p>
            <h3>Remaining Salary: ₹{remaining}</h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
