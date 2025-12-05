import React, { useState, useMemo } from 'react';
import { Search, Filter } from 'lucide-react';
import BlogCard from './BlogCard';
import blogsData from '../../data/blogs.json';

export default function BlogList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('latest');
  const { blogs: blogData, categories: blogCategories } = blogsData;

  // Filter and sort blogs
  const filteredBlogs = useMemo(() => {
    let filtered = blogData;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(blog =>
        blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        blog.author.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(blog => blog.category === selectedCategory);
    }

    // Sort blogs
    if (sortBy === 'latest') {
      filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortBy === 'oldest') {
      filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (sortBy === 'title-asc') {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'title-desc') {
      filtered.sort((a, b) => b.title.localeCompare(a.title));
    }

    return filtered;
  }, [searchTerm, selectedCategory, sortBy]);

  return (
    <div>
      {/* Header Section - refined award-style hero */}
      <section className="py-16 px-6 md:px-20 bg-gradient-to-r from-yellow-50 via-white to-yellow-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-3 tracking-tight">
              Insights & Stories
            </h1>
            <p className="text-gray-700 text-lg max-w-2xl mx-auto">Curated articles about travel, vehicle care, and smarter trips — designed for modern travelers.</p>
          </div>

          {/* Search Bar */}
          <div className="relative max-w-3xl mx-auto mt-6">
            <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search blogs, authors, or topics..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border-0 shadow-md focus:outline-none focus:ring-2 focus:ring-yellow-400 transition bg-white"
            />
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 px-6 md:px-20 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
            {/* Category Filter */}
            <div className="w-full md:w-auto">
              <div className="flex items-center gap-3 mb-3">
                <Filter size={20} className="text-yellow-500" />
                <label className="font-semibold text-gray-900">Category:</label>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedCategory('All')}
                  className={`px-4 py-2 rounded-full font-medium transition ${
                    selectedCategory === 'All'
                      ? 'bg-yellow-500 text-gray-900'
                      : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-yellow-500'
                  }`}
                >
                  All
                </button>
                {blogCategories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.name)}
                    className={`px-4 py-2 rounded-full font-medium transition ${
                      selectedCategory === category.name
                        ? 'bg-yellow-500 text-gray-900'
                        : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-yellow-500'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort Dropdown */}
            <div className="w-full md:w-auto">
              <label className="block font-semibold text-gray-900 mb-2">
                Sort by:
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 rounded-lg border-2 border-gray-300 focus:outline-none focus:border-yellow-500 transition bg-white text-gray-900 font-medium w-full md:w-auto"
              >
                <option value="latest">Latest</option>
                <option value="oldest">Oldest</option>
                <option value="title-asc">Title (A-Z)</option>
                <option value="title-desc">Title (Z-A)</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Blog List Section */}
      <section className="py-12 px-6 md:px-20">
        <div className="max-w-7xl mx-auto">
          {filteredBlogs.length > 0 ? (
            <>
              <div className="mb-6">
                <p className="text-gray-600 text-sm">
                  Showing <span className="font-bold text-gray-900">{filteredBlogs.length}</span> blog{filteredBlogs.length !== 1 ? 's' : ''}
                </p>
              </div>
              {/* Grid Layout - Responsive */}
              <div className="transition-opacity duration-350" key={`${selectedCategory}-${searchTerm}-${sortBy}`}>
                  <div className="grid-wrapper">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                      {filteredBlogs.map((blog, idx) => (
                        <BlogCard key={blog.id} blog={blog} index={idx} />
                      ))}
                    </div>
                  </div>
              </div>
              <style>{`
                @keyframes fadeInUp {
                  0% { opacity: 0; transform: translateY(10px) scale(0.995); }
                  100% { opacity: 1; transform: translateY(0) scale(1); }
                }
                .animate-fadeInUp {
                  animation: fadeInUp 420ms cubic-bezier(.2,.9,.2,1) both;
                }
              `}</style>
            </>
          ) : (
            // No Results State
            <div className="text-center py-16">
              <div className="mb-4">
                <Search size={48} className="mx-auto text-gray-300" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No blogs found</h3>
              <p className="text-gray-600 mb-6">
                {searchTerm || selectedCategory !== 'All'
                  ? 'Try adjusting your search or filters'
                  : 'No blogs available at the moment'}
              </p>
              {(searchTerm || selectedCategory !== 'All') && (
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('All');
                  }}
                  className="px-6 py-2 bg-yellow-500 text-gray-900 font-semibold rounded-lg hover:bg-yellow-400 transition"
                >
                  Clear Filters
                </button>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
