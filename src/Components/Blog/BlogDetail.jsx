import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, Calendar, User, Clock, Share2, ThumbsUp, Facebook, Twitter, Linkedin } from 'lucide-react';
import blogsData from '../../data/blogs.json';

export default function BlogDetail() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [liked, setLiked] = useState(false);
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const { blogs: blogData } = blogsData;

  useEffect(() => {
    const selectedBlog = blogData.find(b => b.id === parseInt(id));
    if (selectedBlog) {
      setBlog(selectedBlog);
      // Get related blogs from same category
      const related = blogData
        .filter(b => b.category === selectedBlog.category && b.id !== selectedBlog.id)
        .slice(0, 3);
      setRelatedBlogs(related);
      // Scroll to top
      window.scrollTo(0, 0);
    }
  }, [id]);

  if (!blog) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading blog...</p>
        </div>
      </div>
    );
  }

  const shareArticle = (platform) => {
    const url = window.location.href;
    const title = blog.title;
    const shareUrls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
    };
    window.open(shareUrls[platform], '_blank', 'width=600,height=400');
  };

  return (
    <div>
      {/* Back Button and Header */}
      <div className="bg-gray-900 text-white py-6 px-6 md:px-20">
        <div className="max-w-4xl mx-auto">
          <Link
            to="/blog"
            className="flex items-center gap-2 text-yellow-500 hover:text-yellow-400 transition mb-4 font-semibold"
          >
            <ChevronLeft size={20} />
            Back to Blogs
          </Link>
        </div>
      </div>

      {/* Banner Image */}
      <div className="h-96 md:h-[500px] overflow-hidden bg-gray-200 relative">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-full object-cover"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 px-6 md:px-20 pb-8">
          <div className="max-w-4xl mx-auto">
            <div className="inline-block mb-4">
              <span className="bg-yellow-500 text-gray-900 px-4 py-2 rounded-full font-semibold text-sm">
                {blog.category}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              {blog.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <div className="px-6 md:px-20 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Meta Information */}
          <div className="bg-gray-50 rounded-lg p-6 mb-8 border-l-4 border-yellow-500">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {/* Author */}
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center">
                    <User size={16} className="text-gray-900" />
                  </div>
                  <span className="text-xs font-semibold text-gray-600 uppercase">Author</span>
                </div>
                <p className="font-semibold text-gray-900">{blog.author}</p>
              </div>

              {/* Date */}
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <Calendar size={18} className="text-yellow-500" />
                  <span className="text-xs font-semibold text-gray-600 uppercase">Date</span>
                </div>
                <p className="font-semibold text-gray-900">{blog.date}</p>
              </div>

              {/* Read Time */}
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <Clock size={18} className="text-yellow-500" />
                  <span className="text-xs font-semibold text-gray-600 uppercase">Read Time</span>
                </div>
                <p className="font-semibold text-gray-900">{blog.readTime} minutes</p>
              </div>

              {/* Category */}
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <Share2 size={18} className="text-yellow-500" />
                  <span className="text-xs font-semibold text-gray-600 uppercase">Category</span>
                </div>
                <p className="font-semibold text-gray-900">{blog.category}</p>
              </div>
            </div>
          </div>

          {/* Social Share Buttons */}
          <div className="flex flex-wrap gap-3 mb-8 pb-8 border-b border-gray-200">
            <span className="text-gray-700 font-semibold flex items-center gap-2">
              <Share2 size={18} className="text-yellow-500" />
              Share:
            </span>
            <button
              onClick={() => shareArticle('facebook')}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              <Facebook size={18} />
              Facebook
            </button>
            <button
              onClick={() => shareArticle('twitter')}
              className="flex items-center gap-2 px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition"
            >
              <Twitter size={18} />
              Twitter
            </button>
            <button
              onClick={() => shareArticle('linkedin')}
              className="flex items-center gap-2 px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition"
            >
              <Linkedin size={18} />
              LinkedIn
            </button>
          </div>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none">
            {blog.content.split('\n\n').map((paragraph, idx) => (
              <p
                key={idx}
                className="text-gray-700 leading-relaxed mb-6 text-base md:text-lg"
              >
                {paragraph.trim()}
              </p>
            ))}
          </div>

          {/* Like Button */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <button
              onClick={() => setLiked(!liked)}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
                liked
                  ? 'bg-yellow-500 text-gray-900'
                  : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
              }`}
            >
              <ThumbsUp size={20} fill={liked ? 'currentColor' : 'none'} />
              {liked ? 'Liked!' : 'Like this article'}
            </button>
          </div>
        </div>
      </div>

      {/* Related Blogs Section */}
      {relatedBlogs.length > 0 && (
        <section
          className="py-16 px-6 md:px-20"
          style={{
            background: "linear-gradient(to right, #F9E5C4 0%, #FFF7E9 50%, #F9E5C4 100%)"
          }}
        >
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-10">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedBlogs.map(relatedBlog => (
                <Link
                  key={relatedBlog.id}
                  to={`/blog/${relatedBlog.id}`}
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition group"
                >
                  <div className="relative h-40 overflow-hidden bg-gray-200">
                    <img
                      src={relatedBlog.image}
                      alt={relatedBlog.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-yellow-500 transition">
                      {relatedBlog.title}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar size={14} className="text-yellow-500" />
                      {relatedBlog.date}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-12 px-6 md:px-20 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to book your perfect car?</h2>
          <p className="text-gray-300 mb-8">
            Explore our wide range of vehicles and make your next journey unforgettable.
          </p>
          <Link to="/" className="inline-block px-8 py-3 bg-yellow-500 text-gray-900 font-semibold rounded-lg hover:bg-yellow-400 transition">
            Browse Our Fleet
          </Link>
        </div>
      </section>
    </div>
  );
}
