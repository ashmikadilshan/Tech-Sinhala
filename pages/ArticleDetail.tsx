
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, incrementViews } from '../store';
import { TRANSLATIONS } from '../constants';
import { GoogleGenAI } from "@google/genai";
import { Clock, Eye, Share2, MessageCircle, Sparkles, ChevronLeft } from 'lucide-react';

const ArticleDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const dispatch = useDispatch();
  const { items, categories, currentLanguage } = useSelector((state: RootState) => state.posts);
  const t = TRANSLATIONS[currentLanguage];
  
  const post = items.find(p => p.slug === slug);
  const category = categories.find(c => c.id === post?.categoryId);

  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  useEffect(() => {
    if (post) {
      dispatch(incrementViews(post.id));
    }
  }, [slug, dispatch]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const generateAiSummary = async () => {
    if (!post) return;
    setLoadingAi(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Summarize this tech article in ${currentLanguage === 'en' ? 'English' : 'Sinhala'} in about 3 sentences: ${post.content}`,
        config: {
          systemInstruction: "You are a tech journalist assistant. Provide concise, accurate summaries."
        }
      });
      setAiSummary(response.text || "Could not generate summary.");
    } catch (err) {
      console.error(err);
      setAiSummary("AI Summary currently unavailable.");
    } finally {
      setLoadingAi(false);
    }
  };

  if (!post) {
    return <div className="text-center py-20 text-2xl font-bold">Article not found</div>;
  }

  return (
    <article className="max-w-4xl mx-auto">
      <Link to="/" className="inline-flex items-center text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 mb-8 font-medium">
        <ChevronLeft className="w-4 h-4 mr-1" /> Back to Home
      </Link>

      <header className="mb-12">
        {category && (
          <span className="inline-block px-4 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-300 text-sm font-bold rounded-full mb-4">
            {category.name}
          </span>
        )}
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight text-slate-900 dark:text-white">
          {post.title}
        </h1>
        <div className="flex flex-wrap items-center gap-6 text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-700 pb-8">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-slate-200 mr-3 overflow-hidden">
              <img src="https://picsum.photos/100" alt="Author" />
            </div>
            <div>
              <span className="block font-bold text-slate-900 dark:text-white">Admin Team</span>
              <span className="text-xs text-slate-600 dark:text-slate-400">Staff Writer</span>
            </div>
          </div>
          <div className="flex items-center space-x-4 ml-auto">
            <span className="flex items-center text-sm"><Clock className="w-4 h-4 mr-1" /> {new Date(post.createdAt).toLocaleDateString()}</span>
            <span className="flex items-center text-sm"><Eye className="w-4 h-4 mr-1" /> {post.views}</span>
          </div>
        </div>
      </header>

      <img 
        src={post.image} 
        alt={post.title} 
        className="w-full aspect-[2/1] object-cover rounded-3xl mb-12 shadow-2xl shadow-primary-500/10"
      />

      <div className="flex flex-col lg:flex-row gap-12">
        <div className="lg:w-3/4">
          {/* AI Summary Widget */}
          <div className="mb-10 p-6 bg-gradient-to-br from-primary-50 to-indigo-50 dark:from-slate-700 dark:to-indigo-950/20 rounded-2xl border border-primary-100 dark:border-primary-900/30">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold flex items-center text-primary-700 dark:text-primary-300">
                <Sparkles className="w-5 h-5 mr-2" /> {t.aiSummary}
              </h3>
              {!aiSummary && !loadingAi && (
                <button 
                  onClick={generateAiSummary}
                  className="text-xs font-bold px-3 py-1 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg shadow-sm hover:shadow-md transition-all"
                >
                  Generate
                </button>
              )}
            </div>
            {loadingAi ? (
              <div className="flex items-center space-x-2 text-primary-600 dark:text-primary-400 animate-pulse">
                <div className="w-2 h-2 bg-current rounded-full"></div>
                <div className="w-2 h-2 bg-current rounded-full"></div>
                <div className="w-2 h-2 bg-current rounded-full"></div>
              </div>
            ) : (
              <p className="text-slate-700 dark:text-slate-200 italic leading-relaxed">
                {aiSummary || "Click generate to see a quick AI overview of this article."}
              </p>
            )}
          </div>

          <div className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-bold prose-a:text-primary-600">
            {post.content.split('\n').map((para, i) => (
              <p key={i} className="mb-6 leading-relaxed text-lg text-slate-700 dark:text-slate-200">
                {para}
              </p>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {post.tags.map(tag => (
                <span key={tag} className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-full text-xs font-medium">#{tag}</span>
              ))}
            </div>
            <div className="flex space-x-2">
              <button className="p-2 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full hover:bg-primary-600 hover:text-white transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
              <button className="p-2 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full hover:bg-primary-600 hover:text-white transition-colors">
                <MessageCircle className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <aside className="lg:w-1/4 space-y-8">
          <div className="sticky top-24">
            <h3 className="font-bold mb-6 text-xl text-slate-900 dark:text-white">{t.relatedPosts}</h3>
            <div className="space-y-6">
              {items.filter(i => i.id !== post.id).slice(0, 3).map(related => (
                <Link key={related.id} to={`/article/${related.slug}`} className="group block">
                  <img src={related.image} className="w-full h-32 object-cover rounded-xl mb-3 group-hover:opacity-90 transition-opacity" />
                  <h4 className="font-bold text-sm text-slate-700 dark:text-slate-200 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-2">
                    {related.title}
                  </h4>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
};

export default ArticleDetail;
