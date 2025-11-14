import Header from "./components/Header";
import UserInput from "./components/UserInput";
import Result from "./components/Result";
import { useState } from "react";
import { calculateInvestmentResults } from "./util/investment";

function App() {
  const [initialInvestment, setInitialInvestment] = useState(10000);
  const [annualInvestment, setAnnualInvestment] = useState(1200);
  const [expectedReturn, setExpectedReturn] = useState(6);
  const [duration, setDuration] = useState(10);

  const result = calculateInvestmentResults({
    initialInvestment,
    annualInvestment,
    expectedReturn,
    duration,
  });

  return (
    <>
      <Header />

      <UserInput
        initialInvestment={initialInvestment}
        annualInvestment={annualInvestment}
        expectedReturn={expectedReturn}
        duration={duration}
        onInitialInvestmentChange={setInitialInvestment}
        onAnnualInvestmentChange={setAnnualInvestment}
        onExpectedReturnChange={setExpectedReturn}
        onDurationChange={setDuration}
      />

      <Result
        resultData={result}
        initialInvestment={initialInvestment}
        annualInvestment={annualInvestment}
      />
    </>
  );
}

export default App;
