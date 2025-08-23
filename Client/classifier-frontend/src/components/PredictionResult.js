import React from "react";

function PredictionResult({ result }) {
  return (
    <div style={{ marginTop: "20px", padding: "10px", border: "1px solid gray" }}>
      <h3>Prediction Result</h3>
      <p><b>Predicted Class:</b> {result.predicted_class}</p>
      <p><b>Confidence:</b> {(result.confidence * 100).toFixed(2)}%</p>
    </div>
  );
}

export default PredictionResult;
