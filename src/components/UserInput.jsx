export default function UserInput({ userInput, handleInputChange }) {
  function onInputChange(event, name) {
    handleInputChange(name, +event.target.value);
  }

  return (
    <section id="user-input">
      <div className="input-group">
        <p>
          <label>Initial investment</label>
          <input
            type="number"
            min="0"
            value={userInput.initialInvestment}
            onChange={() => onInputChange(event, "initialInvestment")}
          />
        </p>

        <p>
          <label>Annual investment</label>
          <input
            type="number"
            min="0"
            value={userInput.annualInvestment}
            onChange={() => onInputChange(event, "annualInvestment")}
          />
        </p>
      </div>

      <div className="input-group">
        <p>
          <label>Expected return</label>
          <input
            type="number"
            min="0"
            value={userInput.expectedReturn}
            onChange={() => onInputChange(event, "expectedReturn")}
          />
        </p>

        <p>
          <label>Duration</label>
          <input
            type="number"
            value={userInput.duration}
            onChange={() => onInputChange(event, "duration")}
          />
        </p>
      </div>
    </section>
  );
}
