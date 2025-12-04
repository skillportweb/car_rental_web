import React from 'react';
import { Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CarCard({ car }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition group">
      <div className="relative h-44 md:h-48 lg:h-40 overflow-hidden">
        <img src={car.image} alt={car.model} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute top-3 left-3 bg-white/80 text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">{car.category}</div>
      </div>

      <div className="p-4 md:p-5">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{car.model}</h3>
            <p className="text-sm text-gray-600 mt-1">{car.subtitle || `${car.seats} seats • ${car.luggage} luggage`}</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-500">From</div>
            <div className="text-xl font-bold text-gray-900">{car.price}</div>
            <div className="text-xs text-gray-500">{car.priceUnit}</div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Users size={16} className="text-yellow-500" />
            <span>{car.seats} Seats</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-yellow-500 text-lg">🧳</span>
            <span>{car.luggage} Luggage</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-yellow-500">❄️</span>
            <span>{car.ac ? 'AC' : 'Non-AC'}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-yellow-500">⛽</span>
            <span>{car.fuel}</span>
          </div>
        </div>

        <div className="mt-5">
          <Link to="/contact" className="block text-center px-4 py-2 bg-yellow-500 text-gray-900 font-semibold rounded-lg hover:bg-yellow-400 transition">Book Now</Link>
        </div>
      </div>
    </div>
  );
}
