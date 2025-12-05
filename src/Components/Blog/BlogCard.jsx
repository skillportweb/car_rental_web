import React from 'react';
import { ChevronRight, Calendar, User, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function BlogCard({ blog, index = 0 }) {
  const getCategoryColor = (category) => {
    const categoryMap = {
      'Travel Tips': 'bg-blue-100 text-blue-800',
      'Industry Insights': 'bg-purple-100 text-purple-800',
      'Sustainability': 'bg-green-100 text-green-800',
      'Travel Guides': 'bg-orange-100 text-orange-800',
      'Maintenance': 'bg-red-100 text-red-800',
      'Business': 'bg-indigo-100 text-indigo-800'
    };
    return categoryMap[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <Link to={`/blog/${blog.id}`}>
      <div
        className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-350 transform hover:-translate-y-2 cursor-pointer h-full animate-fadeInUp"
        style={{ animationDelay: `${index * 80}ms` }}
      >
        {/* Image Container */}
        <div className="relative h-48 md:h-56 overflow-hidden bg-gray-200">
          <img
            src={blog.image}
            alt={blog.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400"></div>
          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getCategoryColor(blog.category)}`}>
              {blog.category}
            </span>
          </div>
          {/* Read Time Badge */}
          <div className="absolute top-4 right-4 bg-yellow-500 text-gray-900 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
            <Clock size={16} />
            {blog.readTime} min
          </div>
        </div>

        {/* Content Container */}
          <div className="p-5 md:p-6 flex flex-col h-full bg-gradient-to-b from-white to-white/95">
          {/* Title */}
          <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-yellow-500 transition-colors duration-200">
            {blog.title}
          </h3>

          {/* Excerpt */}
          <p className="text-gray-600 text-sm md:text-base mb-4 line-clamp-3 flex-grow leading-relaxed">
            {blog.excerpt}
          </p>

          {/* Meta Information */}
          <div className="border-t border-gray-100 pt-4 mb-4">
            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              {/* Author */}
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-yellow-500 flex items-center justify-center">
                  <User size={14} className="text-gray-900" />
                </div>
                <span className="font-medium text-gray-900">{blog.author}</span>
              </div>

              {/* Date */}
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-yellow-500" />
                <span>{blog.date}</span>
              </div>
            </div>
          </div>

          {/* Read More Button */}
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-500 text-gray-900 font-semibold rounded-full hover:bg-yellow-400 transition transform active:scale-95 w-full justify-center md:w-auto group/btn shadow-sm">
            <span className="mr-1">Read More</span>
            <ChevronRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </Link>
  );
}
