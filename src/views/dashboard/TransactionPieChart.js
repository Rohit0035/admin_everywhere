import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

// Predefined colors array
const colors = [
  'rgba(255, 99, 132, 0.6)',
  'rgba(54, 162, 235, 0.6)',
  'rgba(255, 206, 86, 0.6)',
  'rgba(75, 192, 192, 0.6)',
  'rgba(153, 102, 255, 0.6)',
  'rgba(255, 159, 64, 0.6)',
  'rgba(255, 99, 71, 0.6)',
  'rgba(50, 205, 50, 0.6)',
];

const TransactionPieChart = ({ categories }) => {
  const pieChartData = {
    labels: categories.map(item => item.category),
    datasets: [
      {
        label: 'Videos per Category',
        data: categories.map(item => item.count),
        backgroundColor: categories.map((_, index) => colors[index % colors.length]), // Cycle through the colors
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
    },
  };

  return (
    <div className='p-4'>
      <h4>Videos per Category</h4>
      <Pie data={pieChartData} options={options} style={{ width: '200px', height: '200px' }} />
    </div>
  );
};

export default TransactionPieChart;
