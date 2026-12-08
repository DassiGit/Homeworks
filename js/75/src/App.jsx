import Address from './Address';

function App() {
  return (
    <>
      <h1>My React Homework 75</h1>
      <p>I'm learning React!</p>
      <p>Today's date is {new Date().toLocaleDateString()}</p>
   
    <Address street="123 Main Street" city="Toronto" state="Ontario" zip="M5V 2T6" />
    </>
  );
}

export default App;