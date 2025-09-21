import React from 'react';
import { Users, Building2, MapPin, Wheat, TrendingUp, DollarSign } from 'lucide-react';
import { mockData } from '../data/mockData';

export default function Dashboard() {
  const stats = {
    totalFarmers: mockData.farmers.length,
    totalFarms: mockData.farmers.length, // Each farmer has one farm
    totalProvinces: mockData.provinces.length,
    totalProduction: mockData.production.reduce((sum, p) => sum + p.quantity, 0),
    avgFarmSize: mockData.farmers.reduce((sum, f) => sum + f.farmSize, 0) / mockData.farmers.length,
    totalValue: mockData.production.reduce((sum, p) => sum + (p.quantity * 2.5), 0) // Estimated value
  };

  const recentProduction = mockData.production
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  const topFarmers = mockData.farmers
    .sort((a, b) => b.farmSize - a.farmSize)
    .slice(0, 5);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header with Background */}
      <div 
        className="relative bg-gradient-to-r from-green-600 to-green-800 rounded-xl p-8 mb-8 text-white overflow-hidden"
        style={{
          backgroundImage: 'url(/IMG-20250707-WA0011.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay'
        }}
      >
        <div className="absolute inset-0 bg-green-800/80"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">Panel de Control Comercial</h1>
              <p className="text-green-100">Sistema de Gestión del Ministerio de Comercio</p>
            </div>
            <div className="flex items-center space-x-4">
              <img 
                src="/bandera_escudo_guinea.png" 
                alt="Bandera" 
                className="w-16 h-11 object-cover rounded shadow-lg"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
              <img 
                src="/pngtree-equatorial-guinea-coat-of-arms-seal-equatoria-png-image_9236789.png" 
                alt="Escudo" 
                className="w-16 h-16 object-contain"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
            </div>
          </div>
          <div className="text-sm text-green-100">
            República de Guinea Ecuatorial • Ministerio de Comercio y Desarrollo Empresarial
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Agricultores</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalFarmers}</p>
            </div>
            <Users className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Fincas</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalFarms}</p>
            </div>
            <Building2 className="w-8 h-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Provincias</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalProvinces}</p>
            </div>
            <MapPin className="w-8 h-8 text-purple-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-yellow-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Producción Total</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalProduction.toLocaleString()}</p>
              <p className="text-xs text-gray-500">kg/año</p>
            </div>
            <Wheat className="w-8 h-8 text-yellow-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Tamaño Promedio</p>
              <p className="text-2xl font-bold text-gray-900">{stats.avgFarmSize.toFixed(1)}</p>
              <p className="text-xs text-gray-500">hectáreas</p>
            </div>
            <TrendingUp className="w-8 h-8 text-red-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Valor Estimado</p>
              <p className="text-2xl font-bold text-gray-900">${(stats.totalValue / 1000).toFixed(0)}K</p>
              <p className="text-xs text-gray-500">USD</p>
            </div>
            <DollarSign className="w-8 h-8 text-green-600" />
          </div>
        </div>
      </div>

      {/* Recent Activity and Top Farmers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Production */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Wheat className="w-5 h-5 text-green-600 mr-2" />
            Producción Reciente
          </h3>
          <div className="space-y-4">
            {recentProduction.map((production) => {
              const farmer = mockData.farmers.find(f => f.id === production.farmerId);
              return (
                <div key={production.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{production.crop}</p>
                    <p className="text-sm text-gray-600">{farmer?.name}</p>
                    <p className="text-xs text-gray-500">{production.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{production.quantity.toLocaleString()} kg</p>
                    <p className="text-sm text-green-600">{production.quality}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Farmers */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Users className="w-5 h-5 text-blue-600 mr-2" />
            Principales Agricultores
          </h3>
          <div className="space-y-4">
            {topFarmers.map((farmer, index) => {
              const province = mockData.provinces.find(p => p.id === farmer.provinceId);
              return (
                <div key={farmer.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{farmer.name}</p>
                      <p className="text-sm text-gray-600">{province?.name}</p>
                      <p className="text-xs text-gray-500">{farmer.farmType}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{farmer.farmSize} ha</p>
                    <p className="text-sm text-blue-600">Activo</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}