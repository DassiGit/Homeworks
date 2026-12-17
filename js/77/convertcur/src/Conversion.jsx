export default function Conversion({ amount, fromCurrency, toCurrency, rate, date }) {
  return (
    <div>
      <h2>
        {amount} {fromCurrency} = {(amount * rate).toFixed(2)} {toCurrency}
      </h2>

      <p>1 {fromCurrency} = {rate} {toCurrency}</p>
      <p>Rate date: {date}</p>
    </div>
  );
}