import axios from 'axios';

const API = '/api/expenses';

// READ
export const getAllExpenses = () =>
  axios.get(`${API}/getExpenses`);

// CREATE
export const createExpense = (expense) =>
  axios.post(`${API}/create`, expense);

// READ BY ID (your controller has a space before getExpenses)
export const getExpenseById = (id) =>
  axios.get(`${API}/%20getExpenses/${id}`);

// FILTER BY CATEGORY
export const getExpensesByCategory = (category) =>
  axios.get(`${API}/getExpense/cat/${encodeURIComponent(category)}`);

// UPDATE
export const updateExpense = (id, expense) =>
  axios.put(`${API}/update/${id}`, expense);

// DELETE (your controller uses GET)
export const deleteExpense = (id) =>
  axios.get(`${API}/del/${id}`);