import { useState } from "react";
import { currencyConverter } from "./api/postApi";
import { useQuery } from "@tanstack/react-query";

const App = () => {
  const [amount, setAmount] = useState(0);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("PKR");

  //to fetch the data
  const {
    data: convertedAmount,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["currency"],
    queryFn: () => currencyConverter(fromCurrency, toCurrency, amount),
    enabled: false,
  });

  //to handle the currency conversion
  const handleCurrencyConverter = () => {
    if (amount > 0) {
      refetch();
    }
    //setIsLoading(true);
  };

  return (
    <section className="currency-converter">
      <div className="currency-div">
        <h1>Currency Converter</h1>
        <hr />
        <div>
          <label>
            Amount:
            <input
              type="text"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </label>
        </div>
        <section className="currency-selector">
          <label>
            From:
            <select
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
            >
              {
                /* Options will be populated here */
                ["USD", "EUR", "GBP", "JPY", "PKR"].map((currency) => {
                  return (
                    <option key={currency} value={currency}>
                      {currency}
                    </option>
                  );
                })
              }
            </select>
          </label>
          <label>
            To:
            <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
            >
              {
                /* Options will be populated here */
                ["PKR", "USD", "EUR", "GBP", "JPY"].map((currency) => {
                  return (
                    <option key={currency} value={currency}>
                      {currency}
                    </option>
                  );
                })
              }
            </select>
          </label>
        </section>

        <button
          disabled={isLoading || amount <= 0}
          onClick={handleCurrencyConverter}
        >
          {isLoading ? "converting .." : "convert"}
        </button>

        <hr />
        {convertedAmount && (
          <h2>
            {amount} {fromCurrency} = {convertedAmount.toFixed(2)} {toCurrency}
          </h2>
        )}
        {error && <p>An error occurred: {error.message}</p>}
      </div>
    </section>
  );
};

export default App;
