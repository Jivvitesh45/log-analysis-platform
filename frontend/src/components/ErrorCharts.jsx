import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';
import { BarChart3, PieChart } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export default function ErrorCharts({ frequency, rootCause }) {
  if (!frequency || !rootCause) return null;

  const barData = {
    labels: Object.keys(frequency),
    datasets: [
      {
        label: 'Error Frequency',
        data: Object.values(frequency),
        backgroundColor: 'rgba(56, 189, 248, 0.8)', // Tailwind Sky 400
        borderColor: 'rgba(2, 132, 199, 1)', // Tailwind Sky 600
        borderWidth: 1,
        borderRadius: 4,
        hoverBackgroundColor: 'rgba(56, 189, 248, 1)',
      },
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#1e293b',
        titleColor: '#f8fafc',
        bodyColor: '#cbd5e1',
        borderColor: '#334155',
        borderWidth: 1,
        padding: 10,
        displayColors: false,
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: '#334155', // Tailwind Slate 700
          drawBorder: false,
        },
        ticks: {
          color: '#94a3b8', // Tailwind Slate 400
          stepSize: 1
        }
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#94a3b8',
        }
      }
    },
    animation: {
      duration: 1500,
      easing: 'easeOutQuart'
    }
  };

  const pieData = {
    labels: Object.keys(rootCause),
    datasets: [
      {
        label: 'Root Cause Probability (%)',
        data: Object.values(rootCause),
        backgroundColor: [
          'rgba(244, 63, 94, 0.8)',  // Rose
          'rgba(245, 158, 11, 0.8)', // Amber
          'rgba(16, 185, 129, 0.8)', // Emerald
          'rgba(99, 102, 241, 0.8)', // Indigo
          'rgba(168, 85, 247, 0.8)', // Purple
          'rgba(100, 116, 139, 0.8)',// Slate
        ],
        borderColor: '#0f172a', // Slate 950 (background color for gap)
        borderWidth: 4,
        hoverOffset: 4
      },
    ],
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: '#cbd5e1', // Slate 300
          font: {
            size: 13,
            family: "'Inter', sans-serif"
          },
          padding: 20,
          usePointStyle: true,
          pointStyle: 'circle'
        },
      },
      tooltip: {
        backgroundColor: '#1e293b',
        titleColor: '#f8fafc',
        bodyColor: '#cbd5e1',
        borderColor: '#334155',
        borderWidth: 1,
        padding: 10,
        callbacks: {
          label: function(context) {
            let label = context.label || '';
            if (label) {
              label += ': ';
            }
            if (context.parsed !== null) {
              label += context.parsed + '%';
            }
            return label;
          }
        }
      }
    },
    animation: {
      animateScale: true,
      animateRotate: true,
      duration: 1500,
      easing: 'easeOutQuart'
    }
  };

  return (
    <>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl flex flex-col h-96 group relative overflow-hidden transition-all hover:border-sky-500/30">
        <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 rounded-full blur-2xl group-hover:bg-sky-500/10 transition-colors"></div>
        <div className="flex items-center space-x-3 mb-6 relative z-10">
          <div className="bg-sky-500/10 p-2 rounded-lg border border-sky-500/20 shadow-[0_0_15px_rgba(14,165,233,0.15)] group-hover:shadow-[0_0_20px_rgba(14,165,233,0.3)] transition-shadow">
            <BarChart3 className="w-5 h-5 text-sky-400" />
          </div>
          <h3 className="text-xl font-semibold text-slate-100">Error Frequency</h3>
        </div>
        <div className="flex-1 min-h-0 relative z-10">
          <Bar data={barData} options={barOptions} />
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl flex flex-col h-96 group relative overflow-hidden transition-all hover:border-rose-500/30">
        <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full blur-2xl group-hover:bg-rose-500/10 transition-colors"></div>
        <div className="flex items-center space-x-3 mb-6 relative z-10">
          <div className="bg-rose-500/10 p-2 rounded-lg border border-rose-500/20 shadow-[0_0_15px_rgba(244,63,94,0.15)] group-hover:shadow-[0_0_20px_rgba(244,63,94,0.3)] transition-shadow">
            <PieChart className="w-5 h-5 text-rose-400" />
          </div>
          <h3 className="text-xl font-semibold text-slate-100">Root Cause Probability</h3>
        </div>
        <div className="flex-1 min-h-0 relative z-10">
          <Pie data={pieData} options={pieOptions} />
        </div>
      </div>
    </>
  );
}
