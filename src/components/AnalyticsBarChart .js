import React, { useState } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { CCard, CCardBody, CButtonGroup, CButton } from '@coreui/react';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const AnalyticsBarChart = () => {
  const [period, setPeriod] = useState('daily');

  // Define data for each period
  const chartData = {
    daily: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [
        {
          label: 'Pick up Customer',
          data: [5, 7, 6, 8, 5, 9, 4],
          backgroundColor: '#008b9d',
          borderRadius: 5,
        },
        {
          label: 'Drop Customer',
          data: [4, 6, 5, 7, 4, 8, 3],
          backgroundColor: '#001d46',
          borderRadius: 5,
        },
      ],
    },
    weekly: {
      labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
      datasets: [
        {
          label: 'Pick up Customer',
          data: [30, 45, 28, 50],
          backgroundColor: '#008b9d',
          borderRadius: 5,
        },
        {
          label: 'Drop Customer',
          data: [25, 40, 35, 45],
          backgroundColor: '#001d46',
          borderRadius: 5,
        },
      ],
    },
    monthly: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
      datasets: [
        {
          label: 'Pick up Customer',
          data: [120, 140, 150, 170, 160],
          backgroundColor: '#008b9d',
          borderRadius: 5,
        },
        {
          label: 'Drop Customer',
          data: [100, 130, 120, 150, 140],
          backgroundColor: '#001d46',
          borderRadius: 5,
        },
      ],
    },
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          font: {
            size: 14,
          },
        },
      },
      tooltip: {
        enabled: true,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 10,
        },
        grid: {
          color: '#e0e0e0',
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <CCard className="mt-4">
      <CCardBody>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4>Analytics Report</h4>
          <CButtonGroup>
            <CButton
              color={period === 'daily' ? 'primary' : 'secondary'}
              onClick={() => setPeriod('daily')}
            >
              Daily
            </CButton>
            <CButton
              color={period === 'weekly' ? 'primary' : 'secondary'}
              onClick={() => setPeriod('weekly')}
            >
              Weekly
            </CButton>
            <CButton
              color={period === 'monthly' ? 'primary' : 'secondary'}
              onClick={() => setPeriod('monthly')}
            >
              Monthly
            </CButton>
          </CButtonGroup>
        </div>



        <div style={{ maxWidth: '100%', margin: 'auto' }}>
          <Bar data={chartData[period]} options={options} />
        </div>
      </CCardBody>
    </CCard>
  );
};

export default AnalyticsBarChart;
