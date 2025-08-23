import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

function ECGChart({ data }) {
  const chartData = {
    labels: Array.from({ length: data.length }, (_, i) => i),
    datasets: [
      {
        label: "ECG Signal",
        data: data,
        borderColor: "blue",
        fill: false,
        pointRadius: 0, // no dots
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x: { title: { display: true, text: "Time steps" } },
      y: { title: { display: true, text: "Amplitude" } },
    },
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>ECG Waveform</h3>
      <Line data={chartData} options={options} />
    </div>
  );
}

export default ECGChart;
