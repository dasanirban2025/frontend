


import { useEffect, useState } from "react";
import axios from "axios";
import { Line } from "react-chartjs-2";

import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

function Dashboard() {
  const [engines, setEngines] = useState([]);
  const [engine, setEngine] = useState("");
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:5000/engines")
      .then(res => setEngines(res.data));
  }, []);

  useEffect(() => {
    if (engine)
      axios.get(`http://127.0.0.1:5000/engine/${engine}`)
        .then(res => setData(res.data));
  }, [engine]);

  const latest = data[data.length - 1];

  let healthColor = "#22c55e";
  if (latest) {
    if (latest.health < 40) healthColor = "#ef4444";
    else if (latest.health < 70) healthColor = "#f59e0b";
  }

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <h2>Jet Engine Health Monitoring Dashboard</h2>
        <h3>Predictive Maintenance System</h3>
      </header>

      <div style={styles.body}>
        <aside style={styles.sidebar}>
          <label style={styles.label}>Engine Selection</label>
          <select
            style={styles.select}
            onChange={e => setEngine(e.target.value)}
          >
            <option value="">Select Engine Year</option>
            {engines.map(e => (
              <option key={e} value={e}>{e}</option>
            ))}
          </select>

          {latest && (
            <div style={styles.stats}>
              <div style={styles.statBox}>
                <p>RUL</p>
                <h3>{latest.RUL.toFixed(0)}</h3>
              </div>

              <div style={{ ...styles.statBox, borderColor: healthColor }}>
                <p>Health</p>
                <h3 style={{ color: healthColor }}>
                  {latest.health.toFixed(2)}%
                </h3>
              </div>
            </div>
          )}
        </aside>

        <main style={styles.main}>
          <Line
            data={{
              labels: data.map(d => d.cycle),
              datasets: [{
                label: "Health %",
                data: data.map(d => d.health),
                borderColor: healthColor,
                backgroundColor: "rgba(34,197,94,0.08)",
                tension: 0.35
              }]
            }}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { display: false }
              }
            }}
          />
        </main>
      </div>
    </div>
  );
}

const styles = {
  app: {
    width: "100vw",
    height: "100vh",
    background: "#f1f5f9",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    fontFamily: "Inter, system-ui, sans-serif"
  },
  header: {
    height: 82,
    background: "#0f172a",
    color: "#fff",
    padding: "0 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between"
  },
  body: {
    flex: 1,
    display: "flex",
    overflow: "hidden"
  },
  sidebar: {
    width: 280,
    background: "#ffffff",
    padding: 20,
    borderRight: "1px solid #e5e7eb"
  },
  label: {
    fontSize: 14,
    marginBottom: 6,
    display: "block"
  },
  select: {
    width: "100%",
    padding: 10,
    borderRadius: 6,
    border: "1px solid #cbd5e1",
    marginBottom: 20
  },
  stats: {
    display: "grid",
    gap: 12
  },
  statBox: {
    padding: 14,
    border: "2px solid #e5e7eb",
    borderRadius: 10,
    textAlign: "center"
  },
  main: {
    flex: 1,
    padding: 20
  }
};

export default Dashboard;
