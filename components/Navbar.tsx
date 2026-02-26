
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Search, Menu, X, Sun, Moon, Globe, User, LogOut, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { RootState, toggleDarkMode, setLanguage, logout } from '../store';
import { TRANSLATIONS, APP_NAME } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { currentLanguage, isDarkMode, categories } = useSelector((state: RootState) => state.posts);
  const { user } = useSelector((state: RootState) => state.auth);
  const t = TRANSLATIONS[currentLanguage];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${searchQuery}`);
      setIsOpen(false);
    }
  };

  const handleLanguageSwitch = () => {
    dispatch(setLanguage(currentLanguage === 'en' ? 'si' : 'en'));
  };

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-slate-800 border-b border-slate-200/60 dark:border-slate-700/60 shadow-sm">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20 md:h-24">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                <span className="text-white font-black text-xl">T</span>
              </div>
              <span className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-800 dark:text-white">
                {APP_NAME}
              </span>
            </Link>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10">
            <Link to="/" className="relative group text-lg font-bold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              {currentLanguage === 'en' ? 'Home' : 'මුල් පිටුව'}
              <motion.div 
                className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"
              />
            </Link>
            
            <div 
              className="relative"
              onMouseEnter={() => setIsCategoryOpen(true)}
              onMouseLeave={() => setIsCategoryOpen(false)}
            >
              <button className="flex items-center text-lg font-bold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors space-x-1">
                <span>{t.categories}</span>
                <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isCategoryOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {isCategoryOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute top-full left-0 w-64 bg-white dark:bg-slate-700 shadow-xl border border-slate-100 dark:border-slate-600 rounded-xl py-3 mt-2 overflow-hidden"
                  >
                    {categories.map((cat) => (
                      <motion.div
                        key={cat.id}
                        whileHover={{ x: 5, backgroundColor: 'rgba(37, 99, 235, 0.05)' }}
                      >
                        <Link
                          to={`/category/${cat.slug}`}
                          className="block px-6 py-3 text-base font-semibold text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                        >
                          {cat.name}
                        </Link>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-3 md:space-x-6">
            <form onSubmit={handleSearch} className="hidden lg:block relative">
              <input
                type="text"
                placeholder={t.searchPlaceholder}
                className="pl-12 pr-6 py-3 bg-slate-100 dark:bg-slate-700 rounded-xl text-base text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none w-64 transition-all focus:w-80 border border-transparent focus:border-blue-200 dark:focus:border-blue-700"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-slate-400" />
            </form>

            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleLanguageSwitch} 
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors text-slate-600 dark:text-slate-300"
            >
              <Globe className="w-5 h-5" />
            </motion.button>

            <motion.button 
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => dispatch(toggleDarkMode())} 
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors text-slate-600 dark:text-slate-300"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </motion.button>

            {user ? (
              <div className="relative group">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center space-x-2"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-blue-500/20">
                    {user.name.charAt(0)}
                  </div>
                </motion.button>
                <div className="absolute top-full right-0 hidden group-hover:block w-48 bg-white dark:bg-slate-700 shadow-xl border border-slate-100 dark:border-slate-600 rounded-xl py-2 mt-2">
                  <Link to="/admin" className="flex items-center px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-600 font-semibold">
                    <User className="w-4 h-4 mr-2" /> {t.adminPanel}
                  </Link>
                  <button onClick={() => dispatch(logout())} className="flex items-center w-full px-4 py-2 text-red-500 hover:bg-slate-50 dark:hover:bg-slate-600 font-semibold">
                    <LogOut className="w-4 h-4 mr-2" /> {t.logout}
                  </button>
                </div>
              </div>
            ) : (
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link to="/login" className="hidden sm:block px-6 py-3 bg-blue-600 text-white rounded-xl text-base font-bold hover:bg-blue-700 shadow-lg shadow-blue-500/20">
                  {t.login}
                </Link>
              </motion.div>
            )}

            {/* Mobile Menu Toggle */}
            <motion.button 
              whileTap={{ scale: 0.8 }}
              onClick={() => setIsOpen(!isOpen)} 
              className="md:hidden p-2 text-slate-600 dark:text-slate-300"
            >
              {isOpen ? <X /> : <Menu />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 overflow-hidden shadow-2xl"
          >
            <div className="p-6 space-y-6">
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  placeholder={t.searchPlaceholder}
                  className="w-full pl-12 pr-6 py-4 bg-slate-100 dark:bg-slate-700 rounded-xl text-base outline-none border border-transparent text-slate-900 dark:text-white focus:border-blue-300"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-slate-300" />
              </form>
              <div className="grid grid-cols-1 gap-3">
                {categories.map((cat) => (
                  <motion.div key={cat.id} whileTap={{ scale: 0.98 }}>
                    <Link
                      to={`/category/${cat.slug}`}
                      onClick={() => setIsOpen(false)}
                      className="block p-4 bg-slate-50 dark:bg-slate-700 rounded-xl text-lg font-bold text-slate-700 dark:text-slate-200"
                    >
                      {cat.name}
                    </Link>
                  </motion.div>
                ))}
              </div>
              <motion.div whileTap={{ scale: 0.98 }}>
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center py-4 bg-blue-600 text-white rounded-xl font-bold text-lg shadow-xl shadow-blue-500/20"
                >
                  {t.login}
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
