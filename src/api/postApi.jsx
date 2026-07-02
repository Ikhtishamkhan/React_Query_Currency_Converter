import axios from "axios";

const api = axios.create({
  baseURL: "https://v6.exchangerate-api.com/v6/API_KEY/pair/USD/PKR/12", // Replace with your API base URL
});

//te get the current exchange rates
export const currencyConverter = async (fromCurrency, toCurrency, amount) => {
    const res= await api.get(`https://v6.exchangerate-api.com/v6/3b7a1fe42ed0a9b7b3ccc3f6/pair/${fromCurrency}/${toCurrency}/${amount}`);
    console.log(res);
    return res.data.conversion_result;
}
export default currencyConverter;
