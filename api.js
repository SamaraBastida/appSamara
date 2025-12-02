import axios from 'axios';

const API_URL = 'https://teste-samara.onrender.com';
export const api = axios.create({
  baseURL: API_URL,
});

export const registerUser = (username, password) => {
  return api.post('/register', { username, password });
};

export const loginUser = (username, password) => {
  return api.post('/login', { username, password });
};

export const addTransaction = (userId, transaction) => {
  if (!userId) {
    throw new Error('userId é obrigatório para adicionar transação!');
  }
  return api.post('/transactions', { user_id: userId, ...transaction });
};

export const fetchTransactions = userId => {
  return api.get(`/transactions/${userId}`);
};

export const fetchBalance = userId => {
  return api.get(`/balance/${userId}`);
};

export const fetchChartData = userId => {
  return api.get(`/charts/expense_by_reason/${userId}`);
};
