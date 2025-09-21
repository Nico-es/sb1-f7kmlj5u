import React from 'react';
import { 
  BarChart3, 
  Users, 
  MapPin, 
  Wheat, 
  TrendingUp, 
  FileText,
  Home,
  Building2
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Panel Principal', icon: Home },
    { id: 'farmers', label: 'Agricultores', icon: Users },
    { id: 'farms', label: 'Fincas', icon: Building2 },
    { id: 'locations', label: 'Ubicaciones', icon: MapPin },
    { id: 'production', label: 'Producción', icon: Wheat },
    { id: 'analytics', label: 'Análisis', icon: BarChart3 },
    { id: 'trends', label: 'Tendencias', icon: TrendingUp },
    { id: 'reports', label: 'Reportes', icon: FileText },
  ];

  return (
    <aside className="bg-gradient-to-b from-green-800 to-green-900 text-white w-64 min-h-screen shadow-xl">
      {/* INPYDE Logo Section */}
      <div className="p-6 border-b border-green-700">
        <div className="flex items-center justify-center mb-4">
          <img 
            src="/images.png" 
            alt="INPYDE Logo" 
            className="w-16 h-16 object-contain"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
            }}
          />
        </div>
        <div className="text-center">
          <h3 className="text-sm font-bold text-green-100">INPYDE</h3>
          <p className="text-xs text-green-200">Instituto Nacional de Promoción</p>
          <p className="text-xs text-green-200">y Desarrollo Empresarial</p>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onTabChange(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                    activeTab === item.id
                      ? 'bg-green-600 text-white shadow-lg border-l-4 border-white'
                      : 'text-green-100 hover:bg-green-700 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Government Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-green-700">
        <div className="text-center">
          <img 
            src="/pngtree-equatorial-guinea-coat-of-arms-seal-equatoria-png-image_9236789.png" 
            alt="Escudo Nacional" 
            className="w-8 h-8 mx-auto mb-2 object-contain"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
            }}
          />
          <p className="text-xs text-green-200">Gobierno de Guinea Ecuatorial</p>
          <p className="text-xs text-green-300 font-medium">"Unidad • Trabajo • Progreso"</p>
        </div>
      </div>
    </aside>
  );
}