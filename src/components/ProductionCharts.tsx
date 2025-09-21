import React, { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  ArcElement,
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import { Calendar, TrendingUp, PieChart } from 'lucide-react';
import { mockProductionRecords, mockFarmers, mockLocations } from '../data/mockData';
import { format, parseISO } from 'date-fns';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export const ProductionCharts: React.FC = () => {
  const [viewType, setViewType] = useState<'monthly' | 'yearly' | 'farmer' | 'location'>('monthly');

  // Process data for different chart types
  const getMonthlyData = () => {
    const monthlyTotals: { [key: string]: { [product: string]: number } } = {};
    
    mockProductionRecords.forEach(record => {
      const month = format(parseISO(record.date), 'MMM yyyy');
      if (!monthlyTotals[month]) monthlyTotals[month] = {};
      if (!monthlyTotals[month][record.product]) monthlyTotals[month][record.product] = 0;
      monthlyTotals[month][record.product] += record.quantity;
    });

    const months = Object.keys(monthlyTotals).sort();
    const products = [...new Set(mockProductionRecords.map(r => r.product))];
    
    return {
      labels: months,
      datasets: products.map((product, index) => ({
        label: product,
        data: months.map(month => monthlyTotals[month][product] || 0),
        backgroundColor: `hsla(${index * 60}, 70%, 60%, 0.8)`,
        borderColor: `hsla(${index * 60}, 70%, 50%, 1)`,
        borderWidth: 1,
      }))
    };
  };

  const getFarmerData = () => {
    const farmerTotals: { [farmerId: string]: number } = {};
    
    mockProductionRecords.forEach(record => {
      if (!farmerTotals[record.farmerId]) farmerTotals[record.farmerId] = 0;
      farmerTotals[record.farmerId] += record.quantity;
    });

    const farmers = mockFarmers.map(farmer => ({
      name: farmer.name,
      total: farmerTotals[farmer.id] || 0
    })).sort((a, b) => b.total - a.total);

    return {
      labels: farmers.map(f => f.name),
      datasets: [{
        label: 'Total Production (kg)',
        data: farmers.map(f => f.total),
        backgroundColor: 'rgba(34, 197, 94, 0.8)',
        borderColor: 'rgba(34, 197, 94, 1)',
        borderWidth: 1,
      }]
    };
  };

  const getProductDistribution = () => {
    const productTotals: { [product: string]: number } = {};
    
    mockProductionRecords.forEach(record => {
      if (!productTotals[record.product]) productTotals[record.product] = 0;
      productTotals[record.product] += record.quantity;
    });

    const products = Object.entries(productTotals);
    
    return {
      labels: products.map(([product]) => product),
      datasets: [{
        data: products.map(([, total]) => total),
        backgroundColor: [
          '#10B981',
          '#3B82F6',
          '#F59E0B',
          '#EF4444',
          '#8B5CF6',
          '#F97316',
        ],
        borderWidth: 2,
        borderColor: '#fff',
      }]
    };
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Datos de Producción',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  const doughnutOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'right' as const,
      },
      title: {
        display: true,
        text: 'Producción por Producto',
      },
    },
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Análisis de Producción</h2>
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <span className="text-sm text-gray-600">Información en tiempo real</span>
          </div>
        </div>

        <div className="flex space-x-2">
          {[
            { key: 'monthly', label: 'Vista Mensual', icon: Calendar },
            { key: 'farmer', label: 'Por Agricultor', icon: TrendingUp },
            { key: 'location', label: 'Distribución', icon: PieChart },
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setViewType(key as any)}
              className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
                viewType === key
                  ? 'bg-blue-100 text-blue-700 border border-blue-200'
                  : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Icon className="w-4 h-4 mr-2" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {viewType === 'monthly' ? 'Tendencias de Producción Mensual' : 'Producción por Agricultor'}
          </h3>
          {viewType === 'monthly' ? (
            <Line data={getMonthlyData()} options={chartOptions} />
          ) : (
            <Bar data={getFarmerData()} options={chartOptions} />
          )}
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Distribución de Productos</h3>
          <Doughnut data={getProductDistribution()} options={doughnutOptions} />
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">
                {mockProductionRecords.reduce((sum, record) => sum + record.quantity, 0).toLocaleString()}
              </div>
              <div className="text-sm text-gray-500">Producción Total (kg)</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">
                {mockProductionRecords.length}
              </div>
              <div className="text-sm text-gray-500">Registros de Producción</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <PieChart className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">
                {[...new Set(mockProductionRecords.map(r => r.product))].length}
              </div>
              <div className="text-sm text-gray-500">Tipos de Productos</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};