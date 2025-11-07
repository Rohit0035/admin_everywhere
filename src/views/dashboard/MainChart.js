import React, { useEffect, useRef } from 'react';
import { CChartLine } from '@coreui/react-chartjs';
import { getStyle } from '@coreui/utils';

const MainChart = ({ monthlyUsers, monthlyChannels, monthlyVideos, monthlyInquiries }) => {
  const chartRef = useRef(null);

  useEffect(() => {
    document.documentElement.addEventListener('ColorSchemeChange', () => {
      if (chartRef.current) {
        setTimeout(() => {
          chartRef.current.options.scales.x.grid.borderColor = getStyle(
            '--cui-border-color-translucent',
          );
          chartRef.current.options.scales.x.grid.color = getStyle('--cui-border-color-translucent');
          chartRef.current.options.scales.x.ticks.color = getStyle('--cui-body-color');
          chartRef.current.options.scales.y.grid.borderColor = getStyle(
            '--cui-border-color-translucent',
          );
          chartRef.current.options.scales.y.grid.color = getStyle('--cui-border-color-translucent');
          chartRef.current.options.scales.y.ticks.color = getStyle('--cui-body-color');
          chartRef.current.update();
        });
      }
    });
  }, [chartRef]);

  return (
    <>
      <div className='p-4'>
        <h4 className='mb-0'>Monthly Analytics Report</h4>
        <CChartLine
          ref={chartRef}
          style={{ height: '290px', marginTop: '10px' }}
          data={{
            labels: [
              'January', 'February', 'March', 'April', 'May', 'June', 'July',
              'August', 'September', 'October', 'November', 'December'
            ],
            datasets: [
              {
                label: 'Monthly Users',
                backgroundColor: `rgba(${getStyle('--cui-info-rgb')}, .1)`,
                borderColor: getStyle('--cui-info'),
                pointHoverBackgroundColor: getStyle('--cui-info'),
                borderWidth: 2,
                data: monthlyUsers, // Use monthly users data
                fill: true,
              },
              {
                label: 'Monthly Channels',
                backgroundColor: 'transparent',
                borderColor: getStyle('--cui-success'),
                pointHoverBackgroundColor: getStyle('--cui-success'),
                borderWidth: 2,
                data: monthlyChannels, // Use monthly channels data
              },
              {
                label: 'Monthly Videos',
                backgroundColor: 'transparent',
                borderColor: getStyle('--cui-warning'),
                pointHoverBackgroundColor: getStyle('--cui-warning'),
                borderWidth: 1,
                borderDash: [8, 5],
                data: monthlyVideos, // Use monthly videos data
              },
              {
                label: 'Monthly Enquiries',
                backgroundColor: 'transparent',
                borderColor: getStyle('--cui-danger'),
                pointHoverBackgroundColor: getStyle('--cui-danger'),
                borderWidth: 1,
                borderDash: [8, 5],
                data: monthlyInquiries, // Use monthly inquiries data
              },
            ],
          }}
          options={{
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: true,
              },
            },
            scales: {
              x: {
                grid: {
                  color: getStyle('--cui-border-color-translucent'),
                  drawOnChartArea: false,
                },
                ticks: {
                  color: getStyle('--cui-body-color'),
                },
              },
              y: {
                beginAtZero: true,
                border: {
                  color: getStyle('--cui-border-color-translucent'),
                },
                grid: {
                  color: getStyle('--cui-border-color-translucent'),
                },
                max: Math.max(...monthlyUsers, ...monthlyChannels, ...monthlyVideos, ...monthlyInquiries) + 10,
                ticks: {
                  color: getStyle('--cui-body-color'),
                  maxTicksLimit: 5,
                  stepSize: Math.ceil(Math.max(...monthlyUsers, ...monthlyChannels, ...monthlyVideos, ...monthlyInquiries) / 5),
                },
              },
            },
            elements: {
              line: {
                tension: 0.4,
              },
              point: {
                radius: 0,
                hitRadius: 10,
                hoverRadius: 4,
                hoverBorderWidth: 3,
              },
            },
          }}
        />
      </div>
    </>
  );
}

export default MainChart;
