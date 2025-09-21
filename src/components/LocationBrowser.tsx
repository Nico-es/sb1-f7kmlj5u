import React, { useState } from 'react';
import { ChevronRight, MapPin, Globe, Building2, Home } from 'lucide-react';
import { Location } from '../types';
import { mockLocations } from '../data/mockData';

const getLocationIcon = (type: Location['type']) => {
  switch (type) {
    case 'region': return Globe;
    case 'province': return Building2;
    case 'district': return Building2;
    case 'city': return Building2;
    case 'town': return Home;
    case 'village': return MapPin;
    default: return MapPin;
  }
};

export const LocationBrowser: React.FC = () => {
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [breadcrumb, setBreadcrumb] = useState<Location[]>([]);

  const getCurrentChildren = () => {
    if (!selectedLocation) {
      return mockLocations.filter(loc => !loc.parentId);
    }
    return mockLocations.filter(loc => loc.parentId === selectedLocation);
  };

  const handleLocationClick = (location: Location) => {
    setSelectedLocation(location.id);
    setBreadcrumb([...breadcrumb, location]);
  };

  const handleBreadcrumbClick = (index: number) => {
    if (index === -1) {
      setSelectedLocation(null);
      setBreadcrumb([]);
    } else {
      const newBreadcrumb = breadcrumb.slice(0, index + 1);
      setBreadcrumb(newBreadcrumb);
      setSelectedLocation(newBreadcrumb[newBreadcrumb.length - 1].id);
    }
  };

  const children = getCurrentChildren();

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Explorador de Ubicaciones</h2>
        <div className="flex items-center text-sm text-gray-500">
          <MapPin className="w-4 h-4 mr-1" />
          Total de Ubicaciones: {mockLocations.length}
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="flex items-center space-x-2 mb-4 text-sm">
        <button
          onClick={() => handleBreadcrumbClick(-1)}
          className="text-blue-600 hover:text-blue-800 font-medium"
        >
          Todas las Regiones
        </button>
        {breadcrumb.map((loc, index) => (
          <React.Fragment key={loc.id}>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <button
              onClick={() => handleBreadcrumbClick(index)}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              {loc.name}
            </button>
          </React.Fragment>
        ))}
      </div>

      {/* Location Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {children.map((location) => {
          const Icon = getLocationIcon(location.type);
          const childCount = mockLocations.filter(loc => loc.parentId === location.id).length;
          
          return (
            <div
              key={location.id}
              onClick={() => handleLocationClick(location)}
              className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 cursor-pointer transition-all duration-200 group"
            >
              <div className="flex items-center mb-2">
                <Icon className="w-5 h-5 text-gray-500 group-hover:text-blue-600" />
                <span className="ml-2 font-medium text-gray-900 group-hover:text-blue-900">
                  {location.name}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500 capitalize">{location.type}</span>
                {childCount > 0 && (
                  <span className="text-blue-600 font-medium">
                    {childCount} sub-location{childCount !== 1 ? 's' : ''}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {children.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <MapPin className="w-12 h-12 mx-auto mb-4 text-gray-300" />
          <p>No sub-locations found</p>
        </div>
      )}
    </div>
  );
};