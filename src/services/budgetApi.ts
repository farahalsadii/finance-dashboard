import axios from 'axios';

const budgetApi = axios.create({
    baseURL: "https://api.ynab.com/v1",
    headers: {
        Authorization: `Bearer ${import.meta.env.VITE_YNAB_TOKEN}`,
        "Content-Type": "application/json"
    }
});

 
export default budgetApi;