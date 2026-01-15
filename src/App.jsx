// Import useState hook for managing component state, and CSS for styling
import { useState } from 'react';
import './App.css';

function App() {
  // State variables to store user inputs and calculation result
  const [balance, setBalance] = useState('');  // Loan amount
  const [rate, setRate] = useState('');        // Annual interest rate (APR)
  const [term, setTerm] = useState('30');      // Loan term in years (default 30)
  const [output, setOutput] = useState('');    // Calculated monthly payment message

  // Function to calculate monthly mortgage payment
  const calculate = (balance, rate, term) => {
    // Convert string inputs to numbers
    const principal = parseFloat(balance);      // Loan amount as number
    const annualRate = parseFloat(rate);        // Interest rate as number
    const years = parseInt(term);               // Years as whole number

    // Validate that all inputs are valid numbers
    if (isNaN(principal) || isNaN(annualRate) || isNaN(years)) {
      setOutput('Please enter valid numbers');
      return;  // Exit function if invalid
    }

    // Validate that inputs are positive values
    if (principal <= 0 || annualRate < 0 || years <= 0) {
      setOutput('Please enter positive values');
      return;  // Exit function if not positive
    }

    // Calculate monthly interest rate and total number of payments
    const monthlyRate = annualRate / 100 / 12;  // Convert annual % to monthly decimal
    const numberOfPayments = years * 12;         // Total months of payments

    let monthlyPayment;
    
    // Handle zero interest rate (simple division)
    if (monthlyRate === 0) {
      monthlyPayment = principal / numberOfPayments;
    } else {
      // Standard mortgage formula: M = P[i(1+i)^n]/[(1+i)^n - 1]
      monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
                       (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    }

    // Update output state with formatted result (2 decimal places)
    setOutput(`$${monthlyPayment.toFixed(2)} is your payment`);
  };

  // JSX return - the UI structure
  return (
    <>
      {/* Main heading */}
      <h1>Mortgage Calculator</h1>
      
      {/* Loan Balance Input */}
      <div className="input-group">
        <label htmlFor="balance">Loan Balance ($):</label>
        <input
          id="balance"
          data-testid="balance"              // For testing
          type="number"
          value={balance}                     // Controlled input - value from state
          onChange={(e) => setBalance(e.target.value)}  // Update state on change
          placeholder="Enter loan amount"
        />
      </div>

      {/* Interest Rate Input */}
      <div className="input-group">
        <label htmlFor="rate">Interest Rate (APR %):</label>
        <input
          id="rate"
          data-testid="rate"                 // For testing
          type="number"
          step="0.01"                        // Allow decimals (e.g., 6.50)
          value={rate}                       // Controlled input - value from state
          onChange={(e) => setRate(e.target.value)}  // Update state on change
          placeholder="Enter annual rate"
        />
      </div>

      {/* Loan Term Dropdown */}
      <div className="input-group">
        <label htmlFor="term">Loan Term (years):</label>
        <select
          id="term"
          data-testid="term"                 // For testing
          value={term}                       // Controlled input - value from state
          onChange={(e) => setTerm(e.target.value)}  // Update state on change
        >
          <option value="15">15</option>     {/* 15-year option */}
          <option value="30">30</option>     {/* 30-year option */}
        </select>
      </div>

      {/* Calculate Button */}
      <button
        data-testid="submit"                 // For testing
        onClick={() => calculate(balance, rate, term)}  // Call calculate function with current state
      >
        Calculate Payment
      </button>

      {/* Output Display - Shows calculated result */}
      <div id="output" data-testid="output">
        {output}  {/* Display the output state */}
      </div>
    </>
  );
}

// Export component to be used in main.jsx
export default App;