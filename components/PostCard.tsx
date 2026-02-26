
import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { Post, Language, Category } from '../types';
import { TRANSLATIONS } from '../constants';

interface PostCardProps {
  post: Post;
  category: Category | undefined;
  lang: Language;
}

const PostCard: React.FC<PostCardProps> = ({ post, category, lang }) => {
  const t = TRANSLATIONS[lang];
  const date = new Date(post.createdAt).toLocaleDateString(lang === 'en' ? 'en-US' : 'si-LK');

  return (
    <motion.article 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="group bg-white dark:bg-slate-700 rounded-xl overflow-hidden border border-slate-200/60 dark:border-slate-600/60 shadow-sm hover:shadow-md transition-all duration-300"
    >
      <Link to={`/article/${post.slug}`} className="block relative aspect-[16/10] overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        {category && (
          <motion.span 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="absolute top-4 left-4 px-3 py-1 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider rounded-md shadow-sm"
          >
            {category.name}
          </motion.span>
        )}
      </Link>
      <div className="p-6">
        <div className="flex items-center space-x-4 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-300 mb-3">
          <span className="flex items-center"><Clock className="w-3.5 h-3.5 mr-1.5" /> {date}</span>
          <span className="flex items-center"><Eye className="w-3.5 h-3.5 mr-1.5" /> {post.views.toLocaleString()}</span>
        </div>
        <Link to={`/article/${post.slug}`}>
          <h3 className="text-xl font-bold mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors leading-snug text-slate-800 dark:text-white">
            {post.title}
          </h3>
        </Link>
        <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-3 mb-4 leading-relaxed">
          {post.content}
        </p>
        <Link
          to={`/article/${post.slug}`}
          className="inline-flex items-center text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors"
        >
          {t.readMore} <motion.span animate={{ x: [0, 3, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="ml-1">→</motion.span>
        </Link>
      </div>
    </motion.article>
  );
};

export default PostCard;
