export default function ModelResults() {
  return (
    <>
      <h2>Preparing the dataset</h2>
      <p>
        The input has one row per participant. The feature list excludes
        identifiers, laboratory tests and proxies for the target. Missing
        categories use a fixed token. CatBoost handles missing numeric values
        directly.
      </p>
      <p>
        Two stratified splits produced 3,600 training, 1,200 validation and
        1,201 test records. The diabetes class was smaller, so training used
        class weights and early stopping on validation loss.
      </p>
      <table className="metrics">
        <caption>Held-out test results · 1,201 records</caption>
        <thead>
          <tr>
            <th scope="col">Class</th>
            <th scope="col">Recall</th>
            <th scope="col">F1</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["Normal", "33.52%", "0.4726"],
            ["Prediabetes", "56.28%", "0.4873"],
            ["Diabetes", "68.25%", "0.4915"],
          ].map(([name, recall, f1]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td>{recall}</td>
              <td>{f1}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Macro F1 was 0.4838. The confusion matrix shows that only 177 of 528
        normal records were classified correctly. The model also missed 67 of
        211 diabetes records. These errors limit what can be inferred from the
        predictions.
      </p>
      <a href="https://github.com/OtingaMark/SemProject_MLEngine/blob/main/CatBoost_Final.ipynb">
        Inspect the evaluation notebook ↗
      </a>
    </>
  );
}
