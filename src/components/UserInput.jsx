export default function UserInput({
  initialInvestment,
  annualInvestment,
  expectedReturn,
  duration,
  onInitialInvestmentChange,
  onAnnualInvestmentChange,
  onExpectedReturnChange,
  onDurationChange,
}) {
  return (
    <section id="user-input">
      <div className="input-group">
        <p>
          <label>Initial investment</label>
          <input
            type="number"
            value={initialInvestment}
            onChange={(e) => onInitialInvestmentChange(+e.target.value)}
          />
        </p>

        <p>
          <label>Annual investment</label>
          <input
            type="number"
            value={annualInvestment}
            onChange={(e) => onAnnualInvestmentChange(+e.target.value)}
          />
        </p>
      </div>

      <div className="input-group">
        <p>
          <label>Expected return</label>
          <input
            type="number"
            value={expectedReturn}
            onChange={(e) => onExpectedReturnChange(+e.target.value)}
          />
        </p>

        <p>
          <label>Duration</label>
          <input
            type="number"
            value={duration}
            onChange={(e) => onDurationChange(+e.target.value)}
          />
        </p>
      </div>
    </section>
  );
}
