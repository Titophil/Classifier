import React, { useState } from "react";
import PredictionResult from "./PredictionResult";
import ECGChart from "./ECGChart";

function PredictionForm() {
  const [mode, setMode] = useState("text"); 
  const [ecgInput, setEcgInput] = useState("");
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [chartData, setChartData] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let response;

      if (mode === "text") {
     
        const data = ecgInput
          .split(",")
          .map((num) => parseFloat(num.trim()))
          .filter((num) => !isNaN(num));

        if (data.length !== 1) {
          alert(`ECG input must have 188 values, but got ${data.length}`);
          return;
        }

        setChartData(data);

        response = await fetch("http://127.0.0.1:8001/api/predict/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ data }),
        });
      } else {
      
        const formData = new FormData();
        formData.append("file", file);

        response = await fetch("http://127.0.0.1:8001/api/predict_image/", {
          method: "POST",
          body: formData,
        });
      }

      const resultData = await response.json();
      setResult(resultData);
    } catch (err) {
      console.error("Prediction error:", err);
      alert("Something went wrong. Check console for details.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>ECG Classifier</h2>

      {/* Toggle between text input or image upload */}
      <div style={{ marginBottom: "1rem" }}>
        <button onClick={() => setMode("text")}>Text Input</button>
        <button onClick={() => setMode("image")}>Image Upload</button>
      </div>

      <form onSubmit={handleSubmit}>
        {mode === "text" ? (
          <>
            <textarea
              rows="6"
              cols="60"
              placeholder="Paste 188 ECG values separated by commas"
              value={ecgInput}
              onChange={(e) => setEcgInput(e.target.value)}
              style={{ width: "100%", marginBottom: "1rem" }}
            />
          </>
        ) : (
          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            style={{ marginBottom: "1rem" }}
          />
        )}

        <button type="submit">Predict</button>
      </form>

      {/* Show ECG waveform chart if text mode */}
      {mode === "text" && chartData.length > 0 && (
        <ECGChart data={chartData} />
      )}

      {/* Show prediction result */}
      {result && <PredictionResult result={result} />}
    </div>
  );
}

export default PredictionForm;
