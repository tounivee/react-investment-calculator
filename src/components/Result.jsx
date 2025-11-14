import { calculateInvestmentResults, formatter } from "../util/investment";

export default function Result({ userInput }) {
  const resultData = calculateInvestmentResults(userInput);

  return (
    <table id="result">
      <thead>
        <tr>
          <td>Year</td>
          <td>Investment value</td>
          <td>Interest (year)</td>
          <td>Total Interest</td>
          <td>Invested capital</td>
        </tr>
      </thead>
      <tbody>
        {resultData.map((row) => (
          <tr key={row.year}>
            <td>{row.year}</td>
            <td>
              {formatter.format(
                userInput.initialInvestment +
                  userInput.annualInvestment +
                  row.interest
              )}
            </td>
            <td>{formatter.format(row.interest)}</td>
            <td>
              {formatter.format(
                row.valueEndOfYear -
                  row.year * row.annualInvestment -
                  userInput.initialInvestment
              )}
            </td>
            <td>
              {formatter.format(
                row.valueEndOfYear -
                  (row.valueEndOfYear -
                    row.year * row.annualInvestment -
                    userInput.initialInvestment)
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
