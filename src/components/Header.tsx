import React from 'react';
import { Mountain, Phone, MapPin } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="flex items-center space-x-3 mb-4 md:mb-0">
            <Mountain className="h-8 w-8 text-orange-400" />
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">રાજ ખોડિયાર સ્ટોન ક્રશર</h1>
              <p className="text-blue-100 text-sm">Raj Khodiyar Stone Crusher</p>
            </div>
          </div>
          
          <div className="flex flex-col space-y-2 text-sm md:text-right">
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4 text-orange-400" />
              <span>મેથળી ની ધાર (Methali Ni Dhar)</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4 text-orange-400" />
              <span>9737468847</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;