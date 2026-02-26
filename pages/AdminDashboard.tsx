
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { RootState, addPost, deletePost, addCategory, deleteCategory, addUser, deleteUser } from '../store';
import { UserRole, Post, Category, User as UserType } from '../types';
import { Plus, Trash2, Edit, LayoutDashboard, FileText, Settings, Users, BarChart3, FolderTree, TrendingUp, Eye, MessageSquare, Share2 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, Cell } from 'recharts';

const AdminDashboard: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const { items, categories } = useSelector((state: RootState) => state.posts);
  const { items: usersList } = useSelector((state: RootState) => state.users);
  const dispatch = useDispatch();

  const [activeTab, setActiveTab] = useState<'posts' | 'categories' | 'users' | 'analytics' | 'settings'>('posts');
  const [isAddingPost, setIsAddingPost] = useState(false);
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [isAddingUser, setIsAddingUser] = useState(false);

  // Form States for Posts
  const [newPost, setNewPost] = useState<Partial<Post>>({
    title: '',
    content: '',
    categoryId: categories[0]?.id || '',
    tags: [],
    image: 'https://picsum.photos/800/600',
  });

  // Form States for Categories
  const [newCat, setNewCat] = useState<Partial<Category>>({
    name: '',
    slug: '',
  });

  // Form States for Users
  const [newUser, setNewUser] = useState<Partial<UserType>>({
    name: '',
    email: '',
    role: UserRole.USER,
  });

  if (!user || user.role !== UserRole.ADMIN) {
    return <Navigate to="/login" />;
  }

  const handleAddPost = (e: React.FormEvent) => {
    e.preventDefault();
    const post: Post = {
      ...newPost as Post,
      id: Math.random().toString(36).substr(2, 9),
      slug: (newPost.title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      views: 0,
      featured: false,
      createdAt: new Date().toISOString(),
      authorId: user.id,
      language: 'en'
    };
    dispatch(addPost(post));
    setIsAddingPost(false);
    setNewPost({ title: '', content: '', categoryId: categories[0]?.id || '', tags: [], image: 'https://picsum.photos/800/600' });
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const cat: Category = {
      id: Math.random().toString(36).substr(2, 9),
      name: newCat.name as string,
      slug: newCat.slug || (newCat.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
    };
    dispatch(addCategory(cat));
    setIsAddingCategory(false);
    setNewCat({ name: '', slug: '' });
  };

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    const u: UserType = {
      ...newUser as UserType,
      id: Math.random().toString(36).substr(2, 9),
    };
    dispatch(addUser(u));
    setIsAddingUser(false);
    setNewUser({ name: '', email: '', role: UserRole.USER });
  };

  // Mock Analytics Data
  const analyticsData = [
    { name: 'Mon', views: 4000, posts: 24, users: 2400 },
    { name: 'Tue', views: 3000, posts: 13, users: 2210 },
    { name: 'Wed', views: 2000, posts: 98, users: 2290 },
    { name: 'Thu', views: 2780, posts: 39, users: 2000 },
    { name: 'Fri', views: 1890, posts: 48, users: 2181 },
    { name: 'Sat', views: 2390, posts: 38, users: 2500 },
    { name: 'Sun', views: 3490, posts: 43, users: 2100 },
  ];

  const categoryStats = categories.map(cat => ({
    name: cat.name,
    value: items.filter(p => p.categoryId === cat.id).length
  }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Sidebar Nav */}
      <aside className="lg:w-64 space-y-2">
        <div className="p-4 bg-primary-600 text-white rounded-2xl flex items-center space-x-3 mb-6 shadow-lg shadow-primary-500/20">
          <LayoutDashboard />
          <span className="font-bold">Dashboard</span>
        </div>
        <nav className="space-y-1">
          <button 
            onClick={() => setActiveTab('posts')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'posts' ? 'bg-primary-50 dark:bg-primary-800/20 text-primary-600 font-bold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'}`}
          >
            <FileText className="w-5 h-5" /> <span>Posts</span>
          </button>
          <button 
            onClick={() => setActiveTab('categories')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'categories' ? 'bg-primary-50 dark:bg-primary-800/20 text-primary-600 font-bold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'}`}
          >
            <FolderTree className="w-5 h-5" /> <span>Categories</span>
          </button>
          <button 
            onClick={() => setActiveTab('users')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'users' ? 'bg-primary-50 dark:bg-primary-800/20 text-primary-600 font-bold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'}`}
          >
            <Users className="w-5 h-5" /> <span>Users</span>
          </button>
          <button 
            onClick={() => setActiveTab('analytics')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'analytics' ? 'bg-primary-50 dark:bg-primary-800/20 text-primary-600 font-bold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'}`}
          >
            <BarChart3 className="w-5 h-5" /> <span>Analytics</span>
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'settings' ? 'bg-primary-50 dark:bg-primary-800/20 text-primary-600 font-bold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'}`}
          >
            <Settings className="w-5 h-5" /> <span>Settings</span>
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-grow">
        {activeTab === 'posts' && (
          <>
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Post Management</h1>
              <button 
                onClick={() => setIsAddingPost(!isAddingPost)}
                className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-xl font-bold hover:bg-primary-700 transition-colors"
              >
                {isAddingPost ? 'Cancel' : <><Plus className="w-4 h-4 mr-2" /> New Post</>}
              </button>
            </div>

            {isAddingPost && (
              <form onSubmit={handleAddPost} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-primary-100 dark:border-primary-900/30 mb-8 space-y-4 shadow-xl">
                <input 
                  placeholder="Post Title" 
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500"
                  value={newPost.title}
                  onChange={e => setNewPost({...newPost, title: e.target.value})}
                  required
                />
                <textarea 
                  placeholder="Post Content" 
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 border border-slate-200 dark:border-slate-700 rounded-xl outline-none h-48 focus:ring-2 focus:ring-primary-500"
                  value={newPost.content}
                  onChange={e => setNewPost({...newPost, content: e.target.value})}
                  required
                />
                <select 
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500"
                  value={newPost.categoryId}
                  onChange={e => setNewPost({...newPost, categoryId: e.target.value})}
                  required
                >
                  <option value="">Select Category</option>
                  {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                </select>
                <button className="w-full py-3 bg-primary-600 text-white font-bold rounded-xl hover:bg-primary-700 transition-colors">Publish Post</button>
              </form>
            )}

            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 dark:bg-slate-900/50 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    <tr>
                      <th className="px-6 py-4">Title</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4">Views</th>
                      <th className="px-6 py-4">Date</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                    {items.map(post => (
                      <tr key={post.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <img src={post.image} className="w-10 h-10 rounded object-cover mr-3 shadow-sm" />
                            <span className="font-medium line-clamp-1 text-slate-900 dark:text-white">{post.title}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-2 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-300 text-[10px] font-bold rounded uppercase">
                            {categories.find(c => c.id === post.categoryId)?.name || 'Uncategorized'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-700 dark:text-slate-200">{post.views}</td>
                        <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{new Date(post.createdAt).toLocaleDateString()}</td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end space-x-2">
                            <button className="p-2 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"><Edit className="w-4 h-4" /></button>
                            <button 
                              onClick={() => dispatch(deletePost(post.id))}
                              className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {activeTab === 'categories' && (
          <>
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Category Management</h1>
              <button 
                onClick={() => setIsAddingCategory(!isAddingCategory)}
                className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-xl font-bold hover:bg-primary-700 transition-colors"
              >
                {isAddingCategory ? 'Cancel' : <><Plus className="w-4 h-4 mr-2" /> New Category</>}
              </button>
            </div>

            {isAddingCategory && (
              <form onSubmit={handleAddCategory} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-primary-100 dark:border-primary-900/30 mb-8 space-y-4 shadow-xl">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600 dark:text-slate-300 ml-1">Category Name</label>
                  <input 
                    placeholder="e.g. Artificial Intelligence" 
                    className="w-full p-3 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500"
                    value={newCat.name}
                    onChange={e => setNewCat({...newCat, name: e.target.value})}
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600 dark:text-slate-300 ml-1">Slug (Optional - auto-generated if empty)</label>
                  <input 
                    placeholder="e.g. ai-tech" 
                    className="w-full p-3 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500"
                    value={newCat.slug}
                    onChange={e => setNewCat({...newCat, slug: e.target.value})}
                  />
                </div>
                <button className="w-full py-3 bg-primary-600 text-white font-bold rounded-xl hover:bg-primary-700 transition-colors">Save Category</button>
              </form>
            )}

            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 dark:bg-slate-900/50 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    <tr>
                      <th className="px-6 py-4">Name</th>
                      <th className="px-6 py-4">Slug</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                    {categories.map(cat => (
                      <tr key={cat.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
                        <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{cat.name}</td>
                        <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">/{cat.slug}</td>
                        <td className="px-6 py-4 text-right">
                          <button 
                            onClick={() => dispatch(deleteCategory(cat.id))}
                            className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {activeTab === 'users' && (
          <>
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">User Management</h1>
              <button 
                onClick={() => setIsAddingUser(!isAddingUser)}
                className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-xl font-bold hover:bg-primary-700 transition-colors"
              >
                {isAddingUser ? 'Cancel' : <><Plus className="w-4 h-4 mr-2" /> New User</>}
              </button>
            </div>

            {isAddingUser && (
              <form onSubmit={handleAddUser} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-primary-100 dark:border-primary-900/30 mb-8 space-y-4 shadow-xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input 
                    placeholder="Full Name" 
                    className="p-3 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500"
                    value={newUser.name}
                    onChange={e => setNewUser({...newUser, name: e.target.value})}
                    required
                  />
                  <input 
                    type="email"
                    placeholder="Email Address" 
                    className="p-3 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500"
                    value={newUser.email}
                    onChange={e => setNewUser({...newUser, email: e.target.value})}
                    required
                  />
                </div>
                <select 
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500"
                  value={newUser.role}
                  onChange={e => setNewUser({...newUser, role: e.target.value as UserRole})}
                  required
                >
                  <option value={UserRole.USER}>User</option>
                  <option value={UserRole.ADMIN}>Admin</option>
                </select>
                <button className="w-full py-3 bg-primary-600 text-white font-bold rounded-xl hover:bg-primary-700 transition-colors">Add User</button>
              </form>
            )}

            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 dark:bg-slate-900/50 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    <tr>
                      <th className="px-6 py-4">User</th>
                      <th className="px-6 py-4">Email</th>
                      <th className="px-6 py-4">Role</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                    {usersList.map(u => (
                      <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold text-xs mr-3">
                              {u.name.charAt(0)}
                            </div>
                            <span className="font-medium text-slate-900 dark:text-white">{u.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-700 dark:text-slate-200">{u.email}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 text-[10px] font-bold rounded uppercase ${u.role === UserRole.ADMIN ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button 
                            onClick={() => dispatch(deleteUser(u.id))}
                            className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-8">
            <h1 className="text-3xl font-bold mb-8 text-slate-900 dark:text-white">Analytics Overview</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Total Views', value: items.reduce((acc, p) => acc + p.views, 0).toLocaleString(), icon: <Eye className="w-6 h-6" />, color: 'bg-blue-500' },
                { label: 'Total Posts', value: items.length, icon: <FileText className="w-6 h-6" />, color: 'bg-emerald-500' },
                { label: 'Total Users', value: usersList.length, icon: <Users className="w-6 h-6" />, color: 'bg-amber-500' },
                { label: 'Avg. Views/Post', value: Math.round(items.reduce((acc, p) => acc + p.views, 0) / (items.length || 1)), icon: <TrendingUp className="w-6 h-6" />, color: 'bg-rose-500' },
              ].map((stat, i) => (
                <div key={i} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl text-white ${stat.color} shadow-lg`}>
                      {stat.icon}
                    </div>
                    <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Growth +12%</span>
                  </div>
                  <h3 className="text-2xl font-black mb-1 text-slate-900 dark:text-white">{stat.value}</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm font-medium">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
                <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white">Traffic Overview</h3>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={analyticsData}>
                      <defs>
                        <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                      <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                      />
                      <Area type="monotone" dataKey="views" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorViews)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
                <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white">Posts by Category</h3>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={categoryStats}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                      <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                      />
                      <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                        {categoryStats.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-2xl">
            <h1 className="text-3xl font-bold mb-8 text-slate-900 dark:text-white">System Settings</h1>
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-8 space-y-8 shadow-sm">
              <div className="space-y-4">
                <h3 className="font-bold text-lg text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2">General Settings</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">Site Maintenance Mode</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Disable the frontend for visitors</p>
                  </div>
                  <div className="w-12 h-6 bg-slate-200 dark:bg-slate-700 rounded-full relative cursor-pointer">
                    <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-all"></div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">Allow User Registration</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Enable new users to sign up</p>
                  </div>
                  <div className="w-12 h-6 bg-primary-600 rounded-full relative cursor-pointer">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full transition-all"></div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-bold text-lg text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2">API Configuration</h3>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Gemini API Key</label>
                  <input 
                    type="password" 
                    value="************************" 
                    readOnly
                    className="w-full p-3 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl outline-none"
                  />
                </div>
              </div>

              <button className="w-full py-4 bg-primary-600 text-white font-bold rounded-xl hover:bg-primary-700 transition-all shadow-lg shadow-primary-500/20">
                Save All Changes
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
