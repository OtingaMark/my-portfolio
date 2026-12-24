import { Link } from "react-router-dom";

const source =
  "https://github.com/OtingaMark/Kifuko/blob/e89543378dcbe7e3fd74cce19af0684ba4920473/";
const milestones = [
  [
    "Pocket model",
    "Each goal starts with a name and a zero balance. The manager rejects blank and duplicate names, including differences in letter case.",
  ],
  [
    "Balance operations",
    "Deposits and withdrawals update a decimal balance. A result object reports success, a message, the available balance and any shortfall.",
  ],
  [
    "Transfers",
    "The manager validates the source, destination and amount before it moves funds. It checks for insufficient funds and overflow at the destination.",
  ],
];
export default function KifukoProgress({ journal = false }) {
  return (
    <div className="kifuko-progress">
      {journal ? (
        <>
          <small>Current engineering focus · In development</small>
          <h2>Kifuko</h2>
          <p>
            How do you move savings between two goals without losing track of
            either balance? I’m working through that question in a C# and .NET
            console application. It uses in-memory pockets and does not move
            real money.
          </p>
        </>
      ) : (
        <h2>Development milestones</h2>
      )}
      <ol>
        {milestones.map(([name, description]) => (
          <li key={name}>
            <small>Implemented</small>
            <strong>{name}</strong>
            <span>{description}</span>
          </li>
        ))}
      </ol>
      {!journal && (
        <>
          <h2>What the tests cover</h2>
          <p>
            The{" "}
            <a href={source + "Kifuko.Day1.Tests/UnitTest1.cs"}>xUnit test</a>{" "}
            checks that a new pocket starts at zero. The{" "}
            <a href={source + "Kifuko.Day1/Program.cs"}>
              console demonstration
            </a>{" "}
            separately exercises deposits, successful transfers, insufficient
            funds, invalid amounts, missing pockets and transfers to the same
            pocket.
          </p>
        </>
      )}
      <h3>Proposed next steps</h3>
      <p>
        Turn the console examples into automated tests. Check that a rejected
        transfer leaves both balances unchanged and a successful one preserves
        their total. Then explore how to save and restore pockets across
        sessions.
      </p>
      {journal && (
        <div className="actions">
          <Link to="/projects/kifuko">Read the case study →</Link>
          <a href="https://github.com/OtingaMark/Kifuko">GitHub ↗</a>
        </div>
      )}
    </div>
  );
}
