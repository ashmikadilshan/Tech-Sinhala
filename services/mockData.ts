
import { Post, Category } from '../types';

export const MOCK_CATEGORIES: Category[] = [
  { id: '1', slug: 'ai', name: 'Artificial Intelligence' },
  { id: '2', slug: 'mobile', name: 'Mobile Tech' },
  { id: '3', slug: 'gadgets', name: 'Gadgets' },
  { id: '4', slug: 'software', name: 'Software' },
  { id: '5', slug: 'future', name: 'Future Tech' },
];

export const MOCK_POSTS: Post[] = [
  {
    id: 'p1',
    title: '2026 වසරේ උත්පාදක කෘතිම බුද්ධියේ නැගීම (The Rise of Generative AI in 2026)',
    slug: 'rise-of-generative-ai-2026',
    content: '2026 වසරේදී උත්පාදක කෘතිම බුද්ධිය නව මානයන් කරා ළඟා වී ඇති අතර, දැන් මාදිලිවලට එකවර විවිධ ක්‍රම ඔස්සේ තර්ක කිරීමට හැකියාව ඇත. ස්වයංක්‍රීය කේතකරණයේ සිට නිර්මාණාත්මක කලාව දක්වා මෙහි බලපෑම සෑම තැනකම දක්නට ලැබේ. Generative AI has reached new heights in 2026, with models now capable of reasoning across multiple modalities simultaneously.',
    language: 'si',
    categoryId: '1',
    tags: ['AI', 'Future', 'Tech'],
    image: 'https://picsum.photos/id/1/800/600',
    views: 15200,
    featured: true,
    createdAt: new Date().toISOString(),
    authorId: 'admin1'
  },
  {
    id: 'p2',
    title: 'නව ක්වොන්ටම් ප්‍රොසෙසරය කාර්යසාධන වාර්තා බිඳ දමයි (New Quantum Processor Breaks Records)',
    slug: 'quantum-processor-records',
    content: 'ප්‍රමුඛ පෙළේ තාක්ෂණික සමාගමක් කාමර උෂ්ණත්වයේ ක්‍රියා කරන නව ක්වොන්ටම් ප්‍රොසෙසරයක් ප්‍රකාශයට පත් කර ඇත. මෙම ඉදිරි පිම්ම නුදුරු අනාගතයේදී පුද්ගලික ක්වොන්ටම් පරිගණක සඳහා මග පාදනු ඇත. This breakthrough could pave the way for personal quantum computers in the near future.',
    language: 'si',
    categoryId: '5',
    tags: ['Quantum', 'Future', 'Computing'],
    image: 'https://picsum.photos/id/2/800/600',
    views: 25000,
    featured: false,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    authorId: 'admin1'
  },
  {
    id: 'p3',
    title: 'සතියක් පවතින මීළඟ පරම්පරාවේ ස්මාර්ට්ෆෝන් බැටරිය (Next-Gen Smartphone Battery Lasts for a Week)',
    slug: 'next-gen-smartphone-battery',
    content: 'පර්යේෂකයන් විසින් නව ඝන-තත්ව බැටරි තාක්ෂණයක් නිපදවා ඇති අතර එමඟින් ස්මාර්ට්ෆෝන් එක් වරක් ආරෝපණය කිරීමෙන් සතියක් පුරා භාවිතා කළ හැකිය. මෙම තාක්ෂණය 2026 අගභාගය වන විට වෙළඳපොළට පැමිණෙනු ඇතැයි අපේක්ෂා කෙරේ. Researchers have developed a new solid-state battery technology that allows smartphones to last for an entire week on a single charge.',
    language: 'si',
    categoryId: '2',
    tags: ['Mobile', 'Battery', 'Tech'],
    image: 'https://picsum.photos/id/3/800/600',
    views: 5400,
    featured: false,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    authorId: 'admin1'
  }
];
