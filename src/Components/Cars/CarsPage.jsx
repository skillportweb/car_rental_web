import React, { useState, useMemo } from 'react';
import CarCard from './CarCard';
import { cars, categories } from '../../data/carData';

export default function CarsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');

  const visibleCars = useMemo(() => {
    let list = cars;
    if (selectedCategory !== 'All') {
      list = list.filter(c => c.category === selectedCategory);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(c => c.model.toLowerCase().includes(q) || c.category.toLowerCase().includes(q));
    }
    return list;
  }, [selectedCategory, query]);

  return (
    <div className="text-gray-900">
      {/* Hero */}
      <section className="relative">
        <div className="h-56 md:h-72 lg:h-96 bg-cover bg-center rounded-b-3xl overflow-hidden" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1600&q=80&auto=format&fit=crop')` }}>
          <div className="absolute inset-0 bg-black/35"></div>
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20">
              <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight">Find Your Perfect Ride</h1>
              <p className="text-white/90 mt-3 max-w-2xl">Premium cars, professional drivers and flexible plans — Hatchback, Sedan, SUV, Traveller and more.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="py-6 md:py-8 px-6 md:px-12 lg:px-20 -mt-8">
        <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-md p-4 md:p-6 flex flex-col md:flex-row items-center gap-4">
          <div className="flex-1 flex flex-wrap gap-3">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full font-medium transition ${selectedCategory === cat ? 'bg-yellow-500 text-gray-900' : 'bg-white text-gray-700 border border-gray-200 hover:border-yellow-500'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="w-full md:w-56">
            <input
              type="text"
              placeholder="Search model or category..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-yellow-500 outline-none"
            />
          </div>
        </div>
      </section>

      {/* Cars Grid */}
      <section className="py-8 px-6 md:px-12 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Available Cars</h2>
            <p className="text-gray-600 text-sm">Showing <span className="font-semibold text-gray-900">{visibleCars.length}</span> cars</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {visibleCars.map(car => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>

          {visibleCars.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-600">No cars found for the selected category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
