import { Line } from 'react-chartjs-2';
import { useParams } from 'react-router-dom';
import { 
  CategoryScale, 
  Chart, 
  LinearScale, 
  LineController, 
  LineElement, 
  PointElement, 
  Tooltip, 
  Legend, 
  Filler 
} from 'chart.js';
import { useEffect, useState } from 'react';
import axios from 'axios';

const BASE_URL = import.meta.env.VITE_BASE_URL;

Chart.register([LineElement, CategoryScale, LinearScale, PointElement, LineController, Tooltip, Legend, Filler]);

const LineChart = () => {
  const [priceHistory, setPriceHistory] = useState([]);
  const [name, setName] = useState("");
  const { id } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const graphData = await axios.get(`${BASE_URL}/marketItems/trendAnalyze/${id}`);
        setPriceHistory(graphData.data.priceData);
        setName(graphData.data.itemName);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, [id]);

  const data = {
    labels: priceHistory.map((data) =>
      new Date(data.date).toDateString().slice(4, 10)
    ),
    datasets: [
      {
        label: 'Price (₹)',
        data: priceHistory.map((data) => data.price),
        lineTension: 0.35,
        fill: true,
        backgroundColor: 'rgba(46, 125, 50, 0.12)',
        borderColor: '#2e7d32',
        pointBorderColor: '#1b5e20',
        pointBackgroundColor: '#ffffff',
        pointBorderWidth: 2,
        pointHoverRadius: 6,
        pointHoverBackgroundColor: '#2e7d32',
        pointHoverBorderColor: '#ffffff',
        pointRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: '#1b5e20',
        padding: 10,
        cornerRadius: 8,
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        },
        ticks: { 
          font: { size: 10, family: 'system-ui' },
          color: '#6b7280'
        }
      },
      y: {
        grid: {
          color: '#f3f4f6'
        },
        ticks: { 
          font: { size: 10, family: 'system-ui' },
          color: '#6b7280'
        }
      }
    }
  };

  return (
    <div className="chartWrapper">
      <div className="chartTitleRow">
        <h1 className="chartHeading">{name ? `${name} Price Chart` : "Price Chart"}</h1>
        <div className="legendBadge">
          <span className="dot"></span> Price (₹)
        </div>
      </div>
      <div className="canvasBox">
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

export default LineChart;