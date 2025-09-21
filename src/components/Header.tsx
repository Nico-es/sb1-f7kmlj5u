import React from 'react';
import { LogOut, Bell, Settings } from 'lucide-react';

interface HeaderProps {
  onLogout: () => void;
}

export default function Header({ onLogout }: HeaderProps) {
  return (
    <header className="bg-gradient-to-r from-green-700 to-green-800 text-white shadow-lg border-b-4 border-red-500">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Government Branding */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <img 
                src="/bandera_escudo_guinea.png" 
                alt="Bandera de Guinea Ecuatorial" 
                className="w-10 h-7 object-cover rounded shadow-md"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
              <img 
                src="/pngtree-equatorial-guinea-coat-of-arms-seal-equatoria-png-image_9236789.png" 
                alt="Escudo de Guinea Ecuatorial" 
                className="w-10 h-10 object-contain"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
            </div>
            <div>
              <h1 className="text-xl font-bold">MINISTERIO DE COMERCIO</h1>
              <p className="text-sm text-green-100">República de Guinea Ecuatorial</p>
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-green-600 rounded-lg transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-green-600 rounded-lg transition-colors">
              <Settings className="w-5 h-5" />
            </button>
            <div className="h-6 w-px bg-green-600"></div>
            <div className="flex items-center space-x-3">
              <div className="text-right">
                <p className="text-sm font-medium">Administrador</p>
                <p className="text-xs text-green-100">Sistema Agrícola</p>
              </div>
              <button
                onClick={onLogout}
                className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 px-3 py-2 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="text-sm">Salir</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}