import { formatter } from "../util/investment.js";

export default function Result({
  resultData,
  initialInvestment,
  annualInvestment,
}) {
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
          <tr>
            <td>{row.year}</td>
            <td>
              {formatter.format(
                initialInvestment + annualInvestment + row.interest
              )}
            </td>
            <td>{formatter.format(row.interest)}</td>
            <td>{formatter.format(row.year * row.interest)}</td>
            <td>
              {formatter.format(
                initialInvestment + annualInvestment * row.year
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
