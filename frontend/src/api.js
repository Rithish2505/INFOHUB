import axios from "axios";

const API_BASE = "http://localhost:5000/api";

export const getWeather = (city) =>
  axios.get(`${API_BASE}/weather?city=${encodeURIComponent(city)}`);

export const getCurrency = (base = "INR") =>
  axios.get(`${API_BASE}/currency?base=${base}`);

export const getQuote = () =>
  axios.get(`${API_BASE}/quotes`);
