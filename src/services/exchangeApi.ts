import axios from "axios";

const exchangeApi = axios.create({
    baseURL: "https://api.frankfurter.dev/v2"
});

export default exchangeApi;
