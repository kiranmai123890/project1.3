import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement
);

function WeatherChart({ forecast }) {
  if (!forecast) return null;

  const labels = forecast.list
    .slice(0, 8)
    .map(item =>
      new Date(item.dt_txt)
        .toLocaleTimeString([], {
          hour: "2-digit"
        })
    );

  const temps = forecast.list
    .slice(0, 8)
    .map(item => item.main.temp);

  const data = {
    labels,
    datasets: [
      {
        label: "Temperature",
        data: temps,
        borderColor: "#4f7cff",
        tension: 0.4
      }
    ]
  };

  return (
    <div className="chartBox">
      <Line data={data} />
    </div>
  );
}

export default WeatherChart;