
import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { RootState } from '../store';
import { TRANSLATIONS } from '../constants';
import PostCard from '../components/PostCard';
import { TrendingUp, Zap } from 'lucide-react';

const Home: React.FC = () => {
  const { items, categories, currentLanguage } = useSelector((state: RootState) => state.posts);
  const [searchParams] = useSearchParams();
  const t = TRANSLATIONS[currentLanguage];
  
  const search = searchParams.get('search')?.toLowerCase();

  const filteredPosts = useMemo(() => {
    let posts = [...items];
    if (search) {
      posts = posts.filter(p => 
        p.title.toLowerCase().includes(search) || 
        p.content.toLowerCase().includes(search)
      );
    }
    return posts;
  }, [items, search]);

  const featuredPost = useMemo(() => items.find(p => p.featured) || items[0], [items]);
  const trendingPosts = useMemo(() => [...items].sort((a, b) => b.views - a.views).slice(0, 4), [items]);
  const latestPosts = useMemo(() => [...filteredPosts].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()), [filteredPosts]);

  if (search) {
    return (
      <div className="space-y-12">
        <div className="text-center py-12 border-b border-slate-100 dark:border-slate-700">
          <h1 className="text-3xl font-bold mb-4">Search results for "{search}"</h1>
          <p className="text-slate-500">Found {filteredPosts.length} articles</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map(post => (
            <PostCard 
              key={post.id} 
              post={post} 
              lang={currentLanguage} 
              category={categories.find(c => c.id === post.categoryId)} 
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      {featuredPost && (
        <section className="relative h-[70vh] min-h-[500px] rounded-xl overflow-hidden group shadow-2xl shadow-slate-200 dark:shadow-none">
          <img 
            src={featuredPost.image} 
            alt={featuredPost.title} 
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent flex flex-col justify-end p-10 md:p-20">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-block px-5 py-1.5 bg-blue-600 text-white text-sm font-bold rounded-md mb-6 w-max shadow-lg shadow-blue-500/30"
            >
              {t.featured}
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-black text-white mb-8 max-w-4xl leading-[1.1] tracking-tight"
            >
              {featuredPost.title}
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-200 text-xl mb-10 max-w-2xl line-clamp-2 font-medium leading-relaxed"
            >
              {featuredPost.content}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <a 
                href={`#/article/${featuredPost.slug}`} 
                className="bg-white text-slate-950 px-10 py-4 rounded-xl font-bold text-lg w-max hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-xl hover:shadow-blue-500/40 transform hover:-translate-y-1"
              >
                {t.readMore}
              </a>
            </motion.div>
          </div>
        </section>
      )}

      {/* Latest & Trending Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Latest Articles */}
        <div className="lg:col-span-3">
          <div className="flex items-center space-x-2 mb-8 border-b-2 border-blue-600 w-max pb-2">
            <Zap className="text-blue-600 w-6 h-6" />
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">{t.latest}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {latestPosts.map(post => (
              <PostCard 
                key={post.id} 
                post={post} 
                lang={currentLanguage} 
                category={categories.find(c => c.id === post.categoryId)} 
              />
            ))}
          </div>
        </div>

        {/* Sidebar Trending */}
        <div className="space-y-8">
          <div className="flex items-center space-x-2 mb-6 border-b-2 border-orange-500 w-max pb-2">
            <TrendingUp className="text-orange-500 w-6 h-6" />
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">{t.trending}</h2>
          </div>
          <div className="space-y-6">
            {trendingPosts.map((post, idx) => (
              <a 
                key={post.id} 
                href={`#/article/${post.slug}`} 
                className="flex items-start space-x-4 group"
              >
                <span className="text-3xl font-black text-slate-200 dark:text-slate-700 leading-none">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="font-bold group-hover:text-blue-600 transition-colors line-clamp-2 text-slate-800 dark:text-slate-200">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {post.views} {t.views}
                  </p>
                </div>
              </a>
            ))}
          </div>

          <div className="p-6 bg-white dark:bg-slate-700 rounded-xl shadow-sm border border-slate-100 dark:border-slate-600">
            <h3 className="font-bold mb-4 text-slate-800 dark:text-white">{t.categories}</h3>
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <a 
                  key={cat.id} 
                  href={`#/category/${cat.slug}`}
                  className="px-3 py-1 bg-slate-50 dark:bg-slate-600 text-xs font-bold rounded-md hover:bg-blue-600 hover:text-white transition-colors border border-slate-100 dark:border-slate-500"
                >
                  {cat.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
