import { useState, useEffect } from 'react';
import Header from './Header';
import Conversion from './Conversion';
import NoConversion from './NoConversion';
import './App.css'

function App() {
  const [currencies, setCurrencies] = useState([]);
  const [fromCurrency, setFromCurrency] = useState('');
  const [toCurrency, setToCurrency] = useState('');
  const [amount, setAmount] = useState(1);
  const [rate, setRate] = useState(null);
const [date, setDate] = useState('');

  async function getCurrencies(){
      try {
    const response = await fetch('https://api.frankfurter.dev/v1/currencies');

    if (!response.ok) {
      throw new Error('Failed to fetch currencies');
    }

    const data = await response.json();

    setCurrencies(Object.entries(data));

  } catch (error) {
    console.error(error);
  }
  }

  useEffect(() => {
  async function getRate() {
    try {
      const response = await fetch(
        `https://api.frankfurter.dev/v1/latest?base=${fromCurrency}&symbols=${toCurrency}`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch exchange rate');
      }

      const data = await response.json();

      setRate(data.rates[toCurrency]);
      setDate(data.date);

    } catch (error) {
      console.error(error);
    }
  }

  if (fromCurrency && toCurrency) {
    getRate();
  }
}, [fromCurrency, toCurrency]);

  function swapCurrencies(){
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  }

  useEffect(() => {
  getCurrencies();   
  }, []);

  const convertedAmount = amount * rate;

  return (
    <>
    <Header/>
    <select value={fromCurrency} onChange={(e) =>
    setFromCurrency(e.target.value)

    }>
      <option value="" hidden>From</option>
      {currencies.map((currency) => (
  <option key={currency[0]} value={currency[0]}>
    {currency[0]} - {currency[1]}
  </option>
))}
    </select>
    <button onClick={swapCurrencies}>Swap ⇄</button>
    <select value={toCurrency} onChange={(e) =>
    setToCurrency(e.target.value)

    }>
      <option value="" hidden>To</option>
      {currencies.map((currency) => (
  <option key={currency[0]} value={currency[0]}>
    {currency[0]} - {currency[1]}
  </option>
))}
    </select>
    <input type="number" value={amount}onChange={(e)=>
    setAmount(e.target.value)
    } />
{rate !== null && fromCurrency && toCurrency ? (
  <Conversion
    amount={amount}
    fromCurrency={fromCurrency}
    toCurrency={toCurrency}
    rate={rate}
    date={date}
  />
) : (
  <NoConversion/>
)}
    </>
  )
  
}

export default App
