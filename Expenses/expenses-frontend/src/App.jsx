
import { useEffect, useMemo, useState } from 'react';

import {
  getAllExpenses,
  createExpense,
  updateExpense,
  deleteExpense
} from './services/expenseService';

import './App.css';

const emptyForm = {
  title: '',
  description: '',
  amount: '',
  category: '',
  paymentMode: '',
  expenseDate: '',
  merchantName: '',
  location: ''
};

function App() {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState(emptyForm);

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [moneyRain, setMoneyRain] = useState(false);

  // LOAD EXPENSES
  const loadExpenses = async () => {
    try {
      setLoading(true);

      const response = await getAllExpenses();

      setExpenses(response.data);
      setMessage('');

    } catch (error) {
      console.error(error);
      setMessage('Unable to load expenses. Check Spring Boot.');

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  // INPUT CHANGE
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // ADD / UPDATE EXPENSE
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const expense = {
        ...form,
        amount: Number(form.amount)
      };

      if (editingId !== null) {

        await updateExpense(editingId, expense);

        setMessage('Expense updated successfully!');

      } else {

        await createExpense(expense);

        setMessage('Expense added successfully!');

        // MONEY RAIN ANIMATION
        setMoneyRain(true);

        setTimeout(() => {
          setMoneyRain(false);
        }, 4000);

      }

      setForm(emptyForm);
      setEditingId(null);

      await loadExpenses();

    } catch (error) {

      console.error(error);

      setMessage(
        editingId !== null
          ? 'Unable to update expense.'
          : 'Unable to add expense.'
      );
    }
  };

  // EDIT EXPENSE
  const handleEdit = (expense) => {

    setEditingId(expense.expenseid);

    setForm({
      title: expense.title || '',
      description: expense.description || '',
      amount: expense.amount ?? '',
      category: expense.category || '',
      paymentMode: expense.paymentMode || '',
      expenseDate: expense.expenseDate || '',
      merchantName: expense.merchantName || '',
      location: expense.location || ''
    });

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // CANCEL EDIT
  const cancelEdit = () => {

    setEditingId(null);
    setForm(emptyForm);
    setMessage('');

  };

  // DELETE EXPENSE
  const handleDelete = async (id) => {

    if (!window.confirm('Are you sure you want to delete this expense?')) {
      return;
    }

    try {

      await deleteExpense(id);

      setMessage('Expense deleted successfully!');

      await loadExpenses();

    } catch (error) {

      console.error(error);
      setMessage('Unable to delete expense.');

    }
  };

  // CATEGORY LIST
  const categories = [
    'All',
    ...new Set(
      expenses
        .map((e) => e.category)
        .filter(Boolean)
    )
  ];

  // SEARCH AND FILTER
  const filteredExpenses = useMemo(() => {

    return expenses.filter((expense) => {

      const matchesCategory =
        category === 'All' ||
        expense.category === category;

      const searchText = search.toLowerCase();

      const matchesSearch = [
        expense.title,
        expense.description,
        expense.category,
        expense.merchantName,
        expense.location
      ].some((value) =>
        String(value || '')
          .toLowerCase()
          .includes(searchText)
      );

      return matchesCategory && matchesSearch;

    });

  }, [expenses, search, category]);

  // TOTAL AMOUNT
  const totalAmount = expenses.reduce(
    (total, expense) =>
      total + Number(expense.amount || 0),
    0
  );

  // FORMAT MONEY
  const formatAmount = (amount) =>
    Number(amount || 0).toLocaleString('en-IN', {
      style: 'currency',
      currency: 'INR'
    });

  return (

    <div className="app">

      {/* MONEY RAIN */}
      {moneyRain && (

        <div className="money-rain">

          {Array.from({ length: 45 }, (_, i) => (

            <span
              key={i}
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            >
              {['💸', '💵', '💰', '₹'][i % 4]}
            </span>

          ))}

        </div>

      )}

      {/* HEADER */}
      <header className="header">

        <div>
          <h1>💰 Expense Tracker</h1>
          <p>Manage and track your daily expenses</p>
        </div>

        <button
          className="refresh-btn"
          onClick={loadExpenses}
        >
          ↻ Refresh
        </button>

      </header>

      <main className="container">

        {/* DASHBOARD */}
        <section className="dashboard">

          <div className="stat-card">
            <span>📊 Total Expenses</span>
            <h2>{expenses.length}</h2>
          </div>

          <div className="stat-card">
            <span>💰 Total Amount</span>
            <h2>{formatAmount(totalAmount)}</h2>
          </div>

          <div className="stat-card">
            <span>📁 Categories</span>
            <h2>{categories.length - 1}</h2>
          </div>

        </section>

        {/* FORM */}
        <section className="panel">

          <div className="panel-heading">

            <div>
              <h2>
                {editingId !== null
                  ? '✏️ Update Expense'
                  : '➕ Add New Expense'}
              </h2>

              <p>
                Enter your expense information below
              </p>
            </div>

          </div>

          <form onSubmit={handleSubmit}>

            <div className="form-grid">

              <input
                name="title"
                placeholder="Expense Title"
                value={form.title}
                onChange={handleChange}
                required
              />

              <input
                name="amount"
                type="number"
                min="0"
                step="0.01"
                placeholder="Amount (₹)"
                value={form.amount}
                onChange={handleChange}
                required
              />

              <input
                name="category"
                placeholder="Category"
                value={form.category}
                onChange={handleChange}
                required
              />

              <input
                name="paymentMode"
                placeholder="Payment Mode"
                value={form.paymentMode}
                onChange={handleChange}
                required
              />

              <input
                name="expenseDate"
                type="date"
                value={form.expenseDate}
                onChange={handleChange}
                required
              />

              <input
                name="merchantName"
                placeholder="Merchant Name"
                value={form.merchantName}
                onChange={handleChange}
              />

              <input
                name="location"
                placeholder="Location"
                value={form.location}
                onChange={handleChange}
              />

              <textarea
                name="description"
                placeholder="Description"
                value={form.description}
                onChange={handleChange}
                rows="3"
              />

            </div>

            <div className="form-actions">

              <button
                className="primary-btn"
                type="submit"
              >
                {editingId !== null
                  ? 'Update Expense'
                  : 'Add Expense 💸'}
              </button>

              {editingId !== null && (

                <button
                  className="cancel-btn"
                  type="button"
                  onClick={cancelEdit}
                >
                  Cancel
                </button>

              )}

            </div>

          </form>

          {message && (

            <p className="message">
              {message}
            </p>

          )}

        </section>

        {/* ALL EXPENSES */}
        <section className="panel">

          <div className="panel-heading">

            <div>
              <h2>📋 All Expenses</h2>

              <p>
                View, search, edit and delete your expenses
              </p>
            </div>

          </div>

          {/* SEARCH AND FILTER */}
          <div className="filters">

            <input
              type="text"
              placeholder="🔍 Search expenses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >

              {categories.map((item) => (

                <option key={item} value={item}>
                  {item === 'All'
                    ? 'All Categories'
                    : item}
                </option>

              ))}

            </select>

          </div>

          {/* TABLE */}
          <div className="table-wrapper">

            <table>

              <thead>

                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Description</th>
                  <th>Amount</th>
                  <th>Category</th>
                  <th>Payment</th>
                  <th>Date</th>
                  <th>Merchant</th>
                  <th>Location</th>
                  <th>Actions</th>
                </tr>

              </thead>

              <tbody>

                {loading ? (

                  <tr>
                    <td colSpan="10" className="empty">
                      Loading expenses...
                    </td>
                  </tr>

                ) : filteredExpenses.length === 0 ? (

                  <tr>
                    <td colSpan="10" className="empty">
                      No expenses found.
                    </td>
                  </tr>

                ) : (

                  filteredExpenses.map((expense) => (

                    <tr key={expense.expenseid}>

                      <td>{expense.expenseid}</td>

                      <td>{expense.title}</td>

                      <td>{expense.description}</td>

                      <td className="amount">
                        {formatAmount(expense.amount)}
                      </td>

                      <td>
                        <span className="category-tag">
                          {expense.category}
                        </span>
                      </td>

                      <td>{expense.paymentMode}</td>

                      <td>{expense.expenseDate}</td>

                      <td>{expense.merchantName}</td>

                      <td>{expense.location}</td>

                      <td className="actions">

                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(expense)}
                        >
                          ✏️ Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() =>
                            handleDelete(expense.expenseid)
                          }
                        >
                          🗑 Delete
                        </button>

                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

          <p className="record-count">
            Showing {filteredExpenses.length} of {expenses.length} expenses
          </p>

        </section>

      </main>

      <footer className="footer">
        Expense Tracker | Manage Your Money Smartly 💜
      </footer>

    </div>

  );
}

export default App;
