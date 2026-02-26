
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { RootState } from '../store';
import { TRANSLATIONS, APP_NAME, SOCIAL_LINKS } from '../constants';

const Footer: React.FC = () => {
  const { currentLanguage, categories } = useSelector((state: RootState) => state.posts);
  const t = TRANSLATIONS[currentLanguage];
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribed(true);
    setEmail('');
    setTimeout(() => setIsSubscribed(false), 5000);
  };

  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200/60 dark:border-slate-700/60">
      {/* Newsletter Section */}
      <div className="bg-slate-900 dark:bg-slate-800 py-20">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="text-white max-w-xl text-center lg:text-left">
              <h2 className="text-4xl font-black mb-4 tracking-tight">{t.newsletterTitle}</h2>
              <p className="text-slate-400 text-lg font-medium">{t.newsletterDesc}</p>
            </div>
            {isSubscribed ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-emerald-500/20 border border-emerald-500/50 p-6 rounded-2xl text-emerald-400 font-bold text-center lg:w-96"
              >
                ✓ Thank you for subscribing!
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row w-full lg:w-auto gap-4">
                <input
                  type="email"
                  required
                  placeholder="email@example.com"
                  className="flex-grow lg:w-96 px-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" className="px-10 py-4 bg-primary-600 text-white font-bold rounded-2xl hover:bg-primary-700 transition-all shadow-xl shadow-primary-500/20">
                  {t.subscribe}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="flex items-center space-x-3 mb-8">
            <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/20">
              <span className="text-white font-black text-xl">T</span>
            </div>
            <span className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
              {APP_NAME}
            </span>
          </Link>
          <p className="text-slate-500 dark:text-slate-300 mb-10 max-w-md text-lg leading-relaxed font-medium">
            {t.footerDesc}
          </p>
          <div className="flex space-x-5">
            {SOCIAL_LINKS.map((social) => (
              <motion.a
                key={social.name}
                href={social.href}
                whileHover={{ y: -5, scale: 1.1 }}
                className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-primary-600 hover:text-white transition-all shadow-sm"
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-black text-slate-900 dark:text-white text-xl mb-8 uppercase tracking-widest text-sm">{t.categories}</h3>
          <ul className="space-y-4 text-slate-500 dark:text-slate-300 font-medium text-lg">
            {categories.slice(0, 4).map(cat => (
              <li key={cat.id}>
                <Link to={`/category/${cat.slug}`} className="hover:text-primary-600 transition-colors">
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-black text-slate-900 dark:text-white text-xl mb-8 uppercase tracking-widest text-sm">About</h3>
          <ul className="space-y-4 text-slate-500 dark:text-slate-300 font-medium text-lg">
            <li><button onClick={(e) => e.preventDefault()} className="hover:text-primary-600 transition-colors">Our Team</button></li>
            <li><button onClick={(e) => e.preventDefault()} className="hover:text-primary-600 transition-colors">Contact Us</button></li>
            <li><button onClick={(e) => e.preventDefault()} className="hover:text-primary-600 transition-colors">Privacy Policy</button></li>
            <li><button onClick={(e) => e.preventDefault()} className="hover:text-primary-600 transition-colors">Terms of Service</button></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200/60 dark:border-slate-700/60 py-10 text-center text-slate-400 dark:text-slate-300 text-base font-medium">
        &copy; {new Date().getFullYear()} {APP_NAME}. Crafted with passion for the tech community.
      </div>
    </footer>
  );
};

export default Footer;
