/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  Search, 
  LayoutGrid, 
  Newspaper, 
  Gift, 
  User, 
  Bell, 
  Heart, 
  MessageSquare, 
  Share2, 
  MoreHorizontal, 
  Plus, 
  Bookmark, 
  TrendingUp, 
  CheckCircle, 
  ShieldCheck, 
  Award, 
  Lock, 
  Image as LucideImage,
  History,
  Eye,
  Camera,
  Layers,
  List
} from 'lucide-react';

// --- Types ---

type ScreenType = 'feed'| 'news' | 'search' | 'rewards' | 'profile';

interface UserInfo {
  name: string;
  handle: string;
  avatar: string;
}

interface Post {
  id: string;
  user: UserInfo;
  image: string;
  tag?: string;
  content: string;
  likes: string;
  comments: number;
  time: string;
  isWide?: boolean;
  isLarge?: boolean;
}

interface NewsItem {
  id: string;
  type: 'drop' | 'update' | 'auction';
  title: string;
  image: string;
  description: string;
  meta: string;
  isHero?: boolean;
}

// --- Mock Data ---

const FEED_POSTS: Post[] = [
  {
    id: '1',
    user: { name: 'Neo_Collector', handle: '@neo_collector', avatar: 'https://picsum.photos/seed/neo/100/100' },
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDkZMccRsY21qoXb_g3LG0idR5NgXG-Lqjtrc9ED00w1KEQ9gpyA-AhJiX45uDvaHtzgU0Bn0__Js5Lk1fCfKZS83_duDLn8S74weHQZusxQ5xgp6Fu0wAaylcT5ahspKGUjE1kSKVKTBemqAaVR99drgbYJlz6E9aG1fqnx4EKakRHRu55hF-GNGLtlOugxwoRNyOhUJZBEMsi5EBNyfhQn2c4MEFHmWXIYrDa8p7G1r2wcfGrct8gCKD9dKvsLWxQ_hkmAWlY_e4',
    tag: 'PREMIUM FIG',
    content: 'Finally secured the 1/6 scale Vanguard Unit. The articulation on this piece is absolutely insane. Worth the 8-month wait!',
    likes: '1.2k',
    comments: 84,
    time: '2 hours ago',
    isLarge: true,
  },
  {
    id: '2',
    user: { name: 'Speedy_B', handle: '@speedy_b', avatar: 'https://picsum.photos/seed/speedy/100/100' },
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOE8Is3atjF_Y6Eku5Lq0xcGAncc2kmY12JX92u1e4gEG4463cxp1vQbsVD6-eQ0Qz5cyQhS2H9U7PeH3kIchxwSwBawp7Vqon7JOTLyidncU2CXSOP8faKkVYKlVR0ZVgy1xiLEv1tKU7iBJP4YlN-4UnMHZt2OIBfZp4YrMyBdfbqKbFjuwiEuyK7EfcjP9mnu1GIcaHEpi65Lbg6IioOlAPMGyKSViP27nwM2bRKubeHCWkLglM4DIkgPBG3YP0LayRIixe_rI',
    content: '',
    likes: '450',
    comments: 12,
    time: '4 hours ago',
  },
  {
    id: '3',
    user: { name: 'PokeMaster_99', handle: '@pokemaster', avatar: 'https://picsum.photos/seed/poke/100/100' },
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4lF7R29Bfel0sTAEcDReESdKk6RAKsDvyGiladgmHEurUoeRLgbtd0C6qRQCPaoO9IlNPz6Ft4s3N0nWCKZkDtqbzBgzM4yICf1drR5lI7uQ_jt_oCY3SEy_vs-VDag1BtTfBaImq2PunG-7jeHF8X_HdvL1G3JfpcmXvC2YYMeDbrNbSt4UhdfKtG-tUCO9GaUOuiN1BRThGDAYi-nMEZqAvdWgucSkcYo-0gVDjWIeimWeceO2v9KK49YLhXvBulRVCdAcS_f4',
    content: '',
    likes: '2.1k',
    comments: 45,
    time: '1 hour ago',
  },
  {
    id: '4',
    user: { name: 'Luna_Vibe', handle: '@luna_vibe', avatar: 'https://picsum.photos/seed/luna/100/100' },
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQfyr-TM3XnV9m_80ktuEpTEzT7qusV3vbsoPu-cfcZOhgZJ5jyefWhLCvVqrkDag3fHOvVLpUsWEUKgZL3rT3vLbKjSO5-pISu5n5YTCCNCC7tS9NxuAlaGC3UjSekrSfcySJiCIEeGZILzul3eVh1V-0jreEh2i7UX-YdijqORGAexfNnodt5RlIZylH5aATbtKucGb_j48NQX3A-MMwP9ooLZ2JGkPNDJIK5Ta_-0xvHDtXYwSzXZgbD-OH0k7hGyve1iSTdUc',
    tag: 'NEW HAUL!',
    content: 'Loving these new acrylic stands from the latest idol collab.',
    likes: '890',
    comments: 24,
    time: '6 hours ago',
  },
  {
    id: '5',
    user: { name: 'Diecast_Racer', handle: '@diecast_racer', avatar: 'https://picsum.photos/seed/diecast/100/100' },
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPH5qSIHumI_zhcg7Kd6k2fDbdBh7zxnjkSKxRXOsw82-U6N_Kc2wkB3n-JdrrEmwfQCzTK4s1q2U_DIJf6vY--rUJ_AfIVWsuX9tUOiVOidWz4fo0xa2aAHnFF1tHj_XgE5zu5CsJLuO3DaRVYkt86IHlw-nVNsKcLA52wAajgPh5jY3wnCN1nLO8L75dWTbeSAlHpQCUTBuoRZbLHr2O76YIWpsjxo1xBSsxlGaGT-s8D-BwUWA3hbZaQMBWemp3V_LVy0w2sI8',
    content: "Just hit the local flea market and found these gems from '85.",
    likes: '310',
    comments: 18,
    time: '8 hours ago',
    isWide: true,
  }
];

const NEWS_HERO: NewsItem = {
  id: 'hero-1',
  type: 'drop',
  title: 'The 2024 F1 Championship Box Set',
  image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFkrZeAGIitb8oGWdwY4M49m6JUz2erMLSjdyF1ScaS4h2WBMC5R3YwojxCdYPFuAvxdiXEfQiuZkDN-YXHuO4FkXvL9SmKxooN1K6Lh9XLf00dop8n3YNJFx7ealML1jN168fV0B8Z3pfC2fQy-_pti4F4EVNIeGyAvPJ2DZpr3N5pSTIQv_83VsjJDlrL-V0wyPyg9sNaFh8HyvPT5bs6zFd7fp-kvMEn-1YohG_E8ly1p-k0DVD7fxwx0j6RfFwQ7pa7bU1RLI',
  description: 'Mattel announces the most detailed Formula 1 collection in 1:64 scale yet. Featuring all 10 constructor liveries.',
  meta: 'OFFICIAL DROP',
  isHero: true
};

const NEWS_UPDATES: NewsItem[] = [
  {
    id: 'u-1',
    type: 'update',
    title: "Why the '67 Camaro Remains the King of Die-Cast",
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBO7TSrlBDA6j1mw_SMIjV-kKCESbvQG5DIFpS0NsoRawUc21HPiSC5YjLT3DauLh9i3cO5VV8r5MoJgl7JC4pHBqo7m4FaKVVod1xPF00sLYH73lU2zB88-TvsNCINH0UAwcPonkyXdaFAYAdnmrM9v1gZ8aTfzPK955jeKWTq9WyXWIrjb5DIY2s0ciPa7lbSHAV86K_vhJaehb10Y0jH3mjVIxMEbXsIXsceh2eWfG34fDzfWy09C8Uj3ZEMeaN6kX87TkBGwJ0',
    description: '',
    meta: 'MATTEL CREATIONS'
  },
  {
    id: 'u-2',
    type: 'update',
    title: 'The Making of the Limited 1:18 scale 911 S/T',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqJsMESFT1YCTHLlL-A0Tqe45Rg7_D-M4nzyUSuOijYvmf3RXvDiVB-gWmrdu9GwT-YEIlSgcRoDpTadV2TFQNR-APF33dVcWWxdDIAgZ_j8uMlBvldLXOIkRCON90HvWedXfe0M-YuANznCF5DAlyXYU631XeSS1Kf-Jgq3LNnMVUc3TkimXjNGZ3JU9EpQrZyv5r2071C3-rHiC32LH-OsAtNE_7lhd1Y5UdKIX6eZ7Hj7nvM5zOaz2ZUNgObLk1_ZR575U8jy0',
    description: '',
    meta: 'PORSCHE DESIGN'
  },
  {
    id: 'u-3',
    type: 'update',
    title: 'Tour Dates: The Search for the Next Real-Life Legend',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBaOj6qVpBGZHsHBjCrBtQdOmdW-U4nB2OyURxH8nyo9EtRQjgTFiphMXx9R0eDxQZRceLdSBzIhT3A6ILsUVJgmjlQWfDTZIawQBvgteC9O52Ksy8phDXdS4EZJCKD-0ICp8mpZmK-i3YtI2RFaSKlmfAOLxNfkl3c8a8KAiCSIXDk1s0XAi9lw9QFITGFFVaKS6dM6iG2LjV-8teX2pfaFFQp8472x6nCvxg0K1DoLx3_QWJMcckVyZ8UxCatd4fWP9DnRGgA6S0',
    description: '',
    meta: 'HOTWHEELS LEGENDS'
  }
];

const AUCTIONS: NewsItem[] = [
  {
    id: 'a-1',
    type: 'auction',
    title: "1968 'Custom Mustang' Prototypes",
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCiWQPUIuATJ53uUHWKBtX2lForZNGypF8zY3flGTZXA-Kxq3PsTprZUW-Vs4tQRIPzC6Z5SRHQB6l7G4hUNyxsdVwtpaqsEr71jaqjomy08UFBQrorzw5kJ7oIujSAqlnY927Ql2vFGvLRnHUaxyxQ4OMbQgFEuZ1Gknus4ZNfwS-Kam-TW2QICbB9Irg_yev3yOu6QbgEyb1KvfL9nIBDZ7KF9gExaWlJMuxr3TTbKqEVlTdgNboliT3GnY2BO_iszx4PVdiaFkY',
    description: 'Current Bid: $14,200',
    meta: 'ENDING SOON'
  }
];

const SEARCH_CATEGORIES = [
  { title: 'Action Figures', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEjpZWHkgxQG12-KyD49y79-Mtc9lhLsgxaigYEMJHAlZAMPoj8lELsLQRJyJMVS1HvKrLoqlZGoFL6JSjMgAXE6aCmfOnMJhPn9QVpTtGdx2eJeptblf7l96TEBKIq5f2H_w8siVKFkeTgqPOOKY2nnebHseNGyGChFhmOS7sIbX7XpXbNASbKyn7amF4eG9fhOeB8UgC_iSK0fbUffaCefBM4Etx0UgN5q9-pbpMJzvjYH4nPanL4-i4kE6qNI0F3M5DJQii8tI' },
  { title: 'Toys', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBSRMd0ezZhrFWCi6Ty7SW_ofEIhMAvGeumIK40lOYHgMgZ51JrSyXk4YYiFnnGcrD8eBfz-RP-weISuKvhWudnMPai_xNH-DDA1ORwPvrzxJH5UYhsT3JMIWhwYib97VnyBQ3GjysRlTXVR-aqV-V09YwcCDtqECaUshyrvIwNt712nfQBGhGhBcUozUO9Z74nmUjmAYU1000EF01dWV-gkDifE_jhBuS_38243IPwENawF2iOzm0t6FjsOg6WQ57asLb5RpR2uDc' },
  { title: 'Idol Merch', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2_yShY4jADbMFqOP8C7YDGSFoa4cr18qejYzjCU-EpPC-8Rc6sFdm2Q7sWnqj9LKyOoILRKPVORRUV0J8pHrnR4r7mHl_RbECZmo8cjJhnnc9PIwkrHyOvdQlQlsKeSEEwpHwsW6Ysu4oHFseYzgQoHvOLMR_SaW9gUUPMIKn5Id40MlSasukL2muCPcKUiGEb33VsIObdKUwxhEgNo8kf2mr72jpw6OigFl5HvSY33CPPIXjHIgrIuQbszIW7NjKT4ZxsTlnjZg' },
  { title: 'Trading Cards', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWEN0qx-IafOmA2G3LdvFCO5FbC7tWU3fs4t_jYUSNhLkfkc4rJvM-jC-D-zxIrlDYhRqTPSvWsVdgcOt-XHJN10ZI-4zr8bO49XIUJx1bfB1urDFjOivrroRXZk6bQJyy-Yh-J1Ky6_GwOz_XkBx8RFY8Wb82tInJvh4NejDYHct90iQjE51ODOS32SbMmANDTwjyfS0Bz3swFq4e_pzPMZ-5pQMGs-VNSwTVTpX3F8GJeSkfHgZMafm4nDN6KmKYEumH3Xs-cvk' }
];

// --- Subcomponents ---

const TopBar = () => (
  <header className="fixed top-0 z-50 flex justify-between items-center w-full px-6 h-16 bg-white border-b border-zinc-100 font-headline font-medium tracking-tight">
    <div className="flex items-center">
      <Menu className="w-6 h-6 text-zinc-900 cursor-pointer hover:opacity-70" />
    </div>
    <div className="text-xl font-black tracking-tighter text-zinc-900">COLLECTOR</div>
    <div className="flex items-center">
      <Bell className="w-6 h-6 text-zinc-900 cursor-pointer hover:opacity-70" />
    </div>
  </header>
);

const NavBar = ({ active, setActive }: { active: ScreenType, setActive: (s: ScreenType) => void }) => {
  const tabs: { type: ScreenType, icon: any, label: string }[] = [
    { type: 'feed', icon: LayoutGrid, label: 'Feed' },
    { type: 'news', icon: Newspaper, label: 'News' },
    { type: 'search', icon: Search, label: 'Search' },
    { type: 'rewards', icon: Gift, label: 'Rewards' },
    { type: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pt-3 pb-8 bg-white/80 backdrop-blur-md border-t border-zinc-100 shadow-[0_-1px_10px_rgba(0,0,0,0.05)] rounded-t-2xl">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = active === tab.type;
        return (
          <button
            key={tab.type}
            onClick={() => setActive(tab.type)}
            className={`flex flex-col items-center justify-center transition-all duration-200 ${
              isActive ? 'text-zinc-900 scale-110' : 'text-zinc-400 opacity-60 hover:text-zinc-900'
            }`}
          >
            <Icon className={`w-6 h-6 mb-1 ${isActive ? 'fill-current' : ''}`} />
            <span className="font-headline text-[10px] font-bold uppercase tracking-widest">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

// --- Screen Components ---

const FeedScreen = () => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0 }}
    className="pt-20 pb-32 px-4 max-w-2xl mx-auto"
  >
    <section className="mb-8">
      <h1 className="font-headline font-black text-4xl tracking-tighter mb-2">Community Feed</h1>
      <p className="text-zinc-500 font-medium">Trending collections from the community today.</p>
    </section>

    <div className="grid grid-cols-2 gap-4">
      {FEED_POSTS.map(post => (
        <article 
          key={post.id} 
          className={`bg-white rounded-2xl overflow-hidden border border-zinc-100 shadow-sm ${post.isLarge ? 'col-span-2' : post.isWide ? 'col-span-2' : 'col-span-1'}`}
        >
          <div className={`relative ${post.isLarge ? 'aspect-square md:aspect-video' : post.isWide ? 'flex aspect-auto h-40' : 'aspect-square'}`}>
            <img 
              referrerPolicy="no-referrer"
              src={post.image} 
              alt={post.content} 
              className={`w-full h-full object-cover ${post.isWide ? 'w-1/2' : ''}`} 
            />
            {post.tag && (
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-black font-headline tracking-widest text-zinc-900 uppercase">
                {post.tag}
              </div>
            )}
            
            {post.isWide && (
              <div className="w-1/2 p-4 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-full bg-zinc-950 flex items-center justify-center text-[10px] text-white font-bold">DR</div>
                  <p className="text-[10px] font-bold font-headline">{post.user.name}</p>
                </div>
                <p className="text-xs font-medium text-zinc-800 line-clamp-2 leading-tight">{post.content}</p>
                <div className="mt-3 flex gap-4 text-zinc-400">
                  <Heart className="w-4 h-4 cursor-pointer hover:text-red-500" />
                  <MessageSquare className="w-4 h-4 cursor-pointer hover:text-black" />
                </div>
              </div>
            )}
          </div>
          
          {!post.isWide && (
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <img referrerPolicy="no-referrer" src={post.user.avatar} className="w-8 h-8 rounded-full bg-zinc-100" alt={post.user.name} />
                  <div>
                    <p className="text-sm font-bold font-headline leading-none">{post.user.name}</p>
                    <p className="text-[10px] text-zinc-400 mt-1">{post.time}</p>
                  </div>
                </div>
                <MoreHorizontal className="w-5 h-5 text-zinc-400 cursor-pointer" />
              </div>
              {post.content && <p className="text-sm text-zinc-800 leading-relaxed mb-4">{post.content}</p>}
              <div className="flex items-center gap-6 pt-4 border-t border-zinc-50">
                <button className="flex items-center gap-2 text-xs font-bold text-zinc-500 hover:text-zinc-900">
                  <Heart className="w-4 h-4 fill-none" /> {post.likes}
                </button>
                <button className="flex items-center gap-2 text-xs font-bold text-zinc-500 hover:text-zinc-900">
                  <MessageSquare className="w-4 h-4" /> {post.comments}
                </button>
                <button className="flex items-center gap-2 text-xs font-bold text-zinc-500 ml-auto hover:text-zinc-900">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </article>
      ))}
    </div>

    <button className="fixed right-6 bottom-28 w-14 h-14 bg-zinc-900 text-white rounded-full shadow-2xl flex items-center justify-center active:scale-90 transition-transform z-40">
      <Plus className="w-8 h-8" />
    </button>
  </motion.div>
);

const NewsScreen = () => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="pt-20 pb-32 px-4 max-w-4xl mx-auto"
  >
    <section className="mb-12">
      <div className="relative group cursor-pointer overflow-hidden rounded-3xl bg-black aspect-[4/5] md:aspect-video">
        <img referrerPolicy="no-referrer" src={NEWS_HERO.image} className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" alt={NEWS_HERO.title} />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-8 md:p-12">
          <span className="inline-block px-3 py-1 bg-white text-black text-[10px] font-black tracking-widest uppercase mb-4 font-headline">{NEWS_HERO.meta}</span>
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-none mb-6 font-headline uppercase">{NEWS_HERO.title}</h2>
          <p className="text-zinc-300 text-sm md:text-lg max-w-xl font-light mb-8 leading-snug">{NEWS_HERO.description}</p>
          <button className="bg-white text-black px-8 py-3 font-black uppercase text-xs tracking-widest hover:bg-zinc-200 transition-colors">Read Article</button>
        </div>
      </div>
    </section>

    <section className="mb-16">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h3 className="text-2xl font-black tracking-tighter font-headline uppercase">Manufacturer Updates</h3>
          <p className="text-zinc-500 text-xs mt-1">Direct dispatches from the design floor.</p>
        </div>
        <button className="text-[10px] font-black uppercase tracking-widest border-b-2 border-zinc-900 pb-1">View All</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {NEWS_UPDATES.map(item => (
          <div key={item.id} className="group cursor-pointer">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl mb-4 bg-zinc-100">
              <img referrerPolicy="no-referrer" src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={item.title} />
            </div>
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block mb-1 font-headline">{item.meta}</span>
            <h4 className="text-lg font-bold font-headline leading-tight group-hover:underline underline-offset-4">{item.title}</h4>
          </div>
        ))}
      </div>
    </section>

    <section className="mb-16">
      <h3 className="text-2xl font-black tracking-tighter font-headline uppercase mb-8">Live Auctions</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {AUCTIONS.map(item => (
          <div key={item.id} className="relative group overflow-hidden rounded-2xl aspect-square md:aspect-auto md:h-80 bg-zinc-900">
            <img referrerPolicy="no-referrer" src={item.image} className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700" alt={item.title} />
            <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
              <div className="flex items-center space-x-2 mb-2">
                <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
                <span className="text-[10px] font-black uppercase tracking-widest">{item.meta}</span>
              </div>
              <h4 className="text-xl font-black font-headline uppercase leading-none mb-2">{item.title}</h4>
              <p className="text-zinc-400 text-xs mb-4">{item.description}</p>
              <button className="bg-white text-black px-6 py-2 text-[10px] font-black uppercase w-fit hover:bg-zinc-200 transition-all">Bid Now</button>
            </div>
          </div>
        ))}
        <div className="bg-white border border-zinc-100 rounded-2xl p-8 flex flex-col justify-center">
            <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-2 font-headline">Heritage Auctions</span>
            <h4 className="text-2xl font-black font-headline uppercase leading-tight mb-2">Japanese Super Classics Set</h4>
            <p className="text-zinc-500 text-xs mb-6">Starts Dec 12 • 50+ Rarities</p>
            <button className="text-xs font-black uppercase tracking-widest border-b border-zinc-900 w-fit pb-1">Set Reminder</button>
        </div>
      </div>
    </section>
  </motion.div>
);

const SearchScreen = () => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="pt-20 pb-32 px-6 max-w-4xl mx-auto space-y-10"
  >
    <section>
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="w-5 h-5 text-zinc-400" />
        </div>
        <input 
          className="w-full h-14 pl-12 pr-4 bg-white border border-zinc-200 rounded-2xl focus:ring-1 focus:ring-zinc-900 focus:border-zinc-900 outline-none transition-all font-body text-sm" 
          placeholder="Search for rare finds, idols, or sets..." 
          type="text"
        />
      </div>
    </section>

    <section className="space-y-4">
      <div className="flex justify-between items-end">
        <h2 className="font-headline font-bold text-lg text-zinc-900 uppercase tracking-tight">Categories</h2>
        <button className="text-xs font-bold text-zinc-500 hover:underline uppercase tracking-widest">View All</button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {SEARCH_CATEGORIES.map(cat => (
          <div key={cat.title} className="group relative aspect-square overflow-hidden rounded-2xl bg-zinc-100 transition-all hover:shadow-lg cursor-pointer">
            <img referrerPolicy="no-referrer" src={cat.image} className="absolute inset-0 w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-500" alt={cat.title} />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors"></div>
            <div className="absolute bottom-4 left-4 right-4">
              <span className="font-headline text-white text-[11px] font-black tracking-widest uppercase">{cat.title}</span>
            </div>
          </div>
        ))}
      </div>
    </section>

    <section className="space-y-6">
      <h2 className="font-headline font-black text-2xl text-zinc-900 tracking-tight">For You</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="group bg-white border border-zinc-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
          <div className="aspect-video relative overflow-hidden">
            <img referrerPolicy="no-referrer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqfDegXeRk5gGFkojQGJzWxb39MYyYUOvIyOqNpillfWcm3D-evhk_SUvzV8qAWf5Tdtw0HH1WZZSYvsSFAChW0D_nU26yYPzCXzF2slSIQswh2UGPiDdvcQw6TWmHEVuCHyFRpFl13sJzBFLBL12I13wxHoWqZ6uRnX5J3HNRPFhCZsEFtz2Kt7fz_D-wWnTaZbH9G30C5lUO3wYuTKhjjD8c5pg5u8eiQj4x-JVOS31yHbC87wztAA0nR3nWCWPkgJD-rGjGFtQ" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="New release" />
            <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-[9px] font-black font-headline tracking-widest uppercase text-zinc-900">New Release</div>
          </div>
          <div className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-zinc-100 overflow-hidden">
                <img referrerPolicy="no-referrer" src="https://picsum.photos/seed/elite/100/100" className="w-full h-full object-cover" alt="User" />
              </div>
              <div>
                <h4 className="text-xs font-headline font-bold">CollectorElite_88</h4>
                <p className="text-[10px] text-zinc-400">2 hours ago • Rare Finds</p>
              </div>
            </div>
            <h3 className="font-headline font-black text-xl mb-2 text-zinc-900 uppercase tracking-tighter">Unboxing the Platinum Set</h3>
            <p className="text-zinc-500 text-xs leading-relaxed line-clamp-2">Just secured the complete set. The holographic detailing on these cards is absolutely insane...</p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
            <div className="bg-white border border-zinc-100 rounded-3xl p-5 flex items-center gap-4">
                <div className="w-24 h-24 rounded-2xl bg-zinc-50 overflow-hidden flex-shrink-0">
                    <img referrerPolicy="no-referrer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD55VivRzMPj-wgZoFvpE9vF9PviPukyvhrCZhPi0Xj2TnLcyiHTZImGzn1-ji9P7Su0jjV4luj__EM_skSyk2hv4YhgQmuladCyp01kEqaqbnV7x3yJv4RYy93ee2_eJ5Y01hbzKfg8kP0VXJ5_R3AL5iqYDzTBle5I_pOgB5vKnxwU00e7HVqFEa7PXSqO0oKt7Sc-GhczJLJ6Et9ZUfcGdg6qgYBrbDRQ3gY4YlKhUMM_OfBk2xAvTBb96pfyjFJxiU-WVN0YQ0" className="w-full h-full object-contain p-2" alt="Neo-Kyoto" />
                </div>
                <div className="flex-1">
                    <p className="text-[9px] font-black text-zinc-400 uppercase tracking-widest mb-1 font-headline">Recommended</p>
                    <h4 className="text-sm font-bold font-headline mb-3 truncate">Neo-Kyoto Vinyl Figurine</h4>
                    <div className="flex justify-between items-center">
                        <span className="text-lg font-black font-headline tracking-tighter">$124.00</span>
                        <button className="bg-zinc-950 text-white px-4 py-1.5 rounded-xl text-[10px] font-black uppercase hover:bg-zinc-800 transition-all">Add</button>
                    </div>
                </div>
            </div>
            
            <div className="bg-white border border-zinc-100 rounded-3xl p-5 flex items-center gap-4">
                <div className="w-24 h-24 rounded-2xl bg-zinc-950 overflow-hidden flex-shrink-0">
                    <img referrerPolicy="no-referrer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCntb9Z5SbJzZqzmuy0S_nmpZ7KWIwn9QEX3pdg_jSXgiNtHLvg9AdCCKpWDzDsMO1bVKCznavfw6G_PMAHIpVypyEqTfuZdFPSRYNtXyYKTtd1xK_2rh0szyFNI5d_iJRjPYUoZyO-FWZKz9uQF2VP_JEvFjvh9DLQhd6jqBTMRI9pOmkO1tAqaWWFTpfiSXZBXp8pYu3PdaWcfj0cY3cuPgnErYq1grwSnwlbzIZry7PAACWPp4FaHJPkJNEpoEOJvstBw2-kFJA" className="w-full h-full object-cover" alt="Replica" />
                </div>
                <div className="flex-1">
                    <h4 className="text-sm font-bold font-headline mb-1">Replica Tech-Armor</h4>
                    <p className="text-[10px] text-zinc-400 mb-3">Limited stock</p>
                    <div className="flex justify-between items-center">
                        <span className="text-lg font-black font-headline tracking-tighter text-zinc-900">$2,450.00</span>
                        <button className="bg-zinc-200 text-zinc-900 px-3 py-1.5 rounded-xl text-[9px] font-black uppercase">Reserved</button>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  </motion.div>
);

const RewardsScreen = () => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="pt-20 pb-32 px-6 max-w-4xl mx-auto space-y-8"
  >
    <section className="relative bg-zinc-950 text-white rounded-3xl p-8 overflow-hidden shadow-2xl">
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div>
          <h2 className="font-headline text-zinc-500 uppercase tracking-widest text-[10px] font-black mb-4">Current Momentum</h2>
          <div className="flex items-baseline gap-2">
            <span className="text-7xl font-black font-headline tracking-tighter">12</span>
            <span className="text-2xl font-black font-headline text-zinc-500 tracking-tighter">DAY STREAK</span>
          </div>
          <p className="text-zinc-400 mt-6 max-w-xs text-xs font-medium leading-relaxed">You're in the top 5% of collectors this month. Keep the momentum to unlock the Platinum Archive badge.</p>
        </div>
        
        <div className="grid grid-cols-7 gap-2">
          {[1,2,3,4].map(i => (
            <div key={i} className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-zinc-950">
                <CheckCircle className="w-5 h-5 fill-current" />
            </div>
          ))}
          <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center text-white">
            <span className="text-[10px] font-black">FRI</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center text-zinc-600">
            <span className="text-[10px] font-black">SAT</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center text-zinc-600">
            <span className="text-[10px] font-black">SUN</span>
          </div>
        </div>
      </div>
      <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-zinc-800/30 rounded-full blur-3xl"></div>
    </section>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2 bg-white rounded-3xl p-8 border border-zinc-100 shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-8">
            <div>
              <h3 className="font-headline font-black text-xl text-zinc-950 tracking-tighter uppercase">XP Milestone</h3>
              <p className="text-zinc-400 text-xs mt-1 font-bold">Level 24 Archivist</p>
            </div>
            <div className="bg-zinc-900 text-white px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase">8,450 XP</div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between text-[10px] font-black text-zinc-400 uppercase tracking-widest">
              <span>Progress to Level 25</span>
              <span>82%</span>
            </div>
            <div className="w-full bg-zinc-50 h-3 rounded-full overflow-hidden">
              <div className="bg-zinc-950 h-full rounded-full" style={{ width: '82%' }}></div>
            </div>
          </div>
        </div>
        <div className="mt-8 flex items-center gap-3 text-xs font-bold text-zinc-500">
          <TrendingUp className="w-5 h-5 text-zinc-950" />
          <span>+450 XP earned today from 3 validations</span>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-8 border border-zinc-100 shadow-sm flex flex-col justify-between">
        <div>
          <h3 className="font-headline font-black text-xl text-zinc-950 tracking-tighter uppercase mb-1">Growth</h3>
          <p className="text-zinc-400 text-[10px] font-bold uppercase tracking-widest">Last 30 Days</p>
        </div>
        <div className="flex items-end justify-between h-20 gap-1 mt-6">
          {[20, 45, 15, 80, 40, 65, 100].map((h, i) => (
            <div key={i} className={`flex-1 rounded-t-lg transition-all ${i === 6 || i === 3 ? 'bg-zinc-950' : 'bg-zinc-100'}`} style={{ height: `${h}%` }}></div>
          ))}
        </div>
        <div className="mt-6 flex flex-col">
          <span className="text-3xl font-black font-headline text-zinc-950 tracking-tighter">+142</span>
          <span className="text-[9px] font-black text-zinc-400 uppercase tracking-widest">New Assets Added</span>
        </div>
      </div>
    </div>

    <section>
        <div className="flex justify-between items-center mb-6">
            <h2 className="font-headline font-black text-2xl tracking-tighter text-zinc-950 uppercase">Unlocked Badges</h2>
            <button className="text-[10px] font-black text-zinc-400 uppercase tracking-widest hover:text-zinc-950">View All</button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
            {[
                { name: 'Alpha Curator', icon: ShieldCheck, color: 'text-blue-500', bg: 'bg-blue-50' },
                { name: 'Streak Master', icon: Award, color: 'text-amber-500', bg: 'bg-amber-50' },
                { name: 'Eco-Validator', icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-50' },
                { name: 'Top Contributor', icon: Heart, color: 'text-rose-500', bg: 'bg-rose-50' },
            ].map((badge, i) => {
                const Icon = badge.icon;
                return (
                    <div key={i} className="flex-shrink-0 w-36 h-48 bg-white border border-zinc-100 rounded-3xl flex flex-col items-center justify-center p-6 text-center group hover:border-zinc-900 transition-all shadow-sm">
                        <div className={`w-16 h-16 ${badge.bg} rounded-full flex items-center justify-center mb-6`}>
                            <Icon className={`w-8 h-8 ${badge.color} fill-current`} />
                        </div>
                        <span className="text-[10px] font-black font-headline leading-tight text-zinc-950 uppercase tracking-widest">{badge.name}</span>
                    </div>
                )
            })}
            <div className="flex-shrink-0 w-36 h-48 bg-zinc-50 border border-dashed border-zinc-200 rounded-3xl flex flex-col items-center justify-center p-6 text-center opacity-40">
                <div className="w-16 h-16 bg-zinc-200 rounded-full flex items-center justify-center mb-6">
                    <Lock className="w-8 h-8 text-zinc-400" />
                </div>
                <span className="text-[10px] font-black font-headline leading-tight text-zinc-400 uppercase tracking-widest">Legendary Tier</span>
            </div>
        </div>
    </section>

    <section className="space-y-4 pb-12">
      <h2 className="font-headline font-black text-2xl tracking-tighter text-zinc-950 uppercase">Active Challenges</h2>
      <div className="space-y-4">
        {[
            { title: 'Visual Hunter', desc: 'Identify 10 unique vintage labels today.', xp: '+200 XP', progress: 70, icon: LucideImage },
            { title: 'The Chronicler', desc: 'Write 5 detailed descriptions for your collection.', xp: '+500 XP', progress: 40, icon: History },
        ].map((chal, i) => {
            const Icon = chal.icon;
            return (
                <div key={i} className="bg-white p-6 rounded-3xl border border-zinc-100 flex items-center gap-6 group shadow-sm hover:shadow-md transition-all">
                    <div className="w-14 h-14 bg-zinc-50 rounded-2xl flex items-center justify-center group-hover:bg-zinc-950 group-hover:text-white transition-all duration-300">
                        <Icon className="w-7 h-7" />
                    </div>
                    <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                            <h4 className="font-black text-zinc-950 uppercase tracking-tighter text-lg">{chal.title}</h4>
                            <span className="text-[10px] font-black bg-zinc-100 px-3 py-1 rounded-full uppercase text-zinc-600">{chal.xp}</span>
                        </div>
                        <p className="text-xs text-zinc-400 mb-4 font-bold">{chal.desc}</p>
                        <div className="w-full bg-zinc-50 h-2 rounded-full overflow-hidden">
                            <div className="bg-zinc-950 h-full rounded-full transition-all duration-1000" style={{ width: `${chal.progress}%` }}></div>
                        </div>
                    </div>
                </div>
            )
        })}
      </div>
    </section>
  </motion.div>
);

const ProfileScreen = () => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="pt-24 pb-32 px-6 max-w-2xl mx-auto flex flex-col items-center"
  >
    <div className="relative mb-8">
        <div className="w-32 h-32 rounded-full border-4 border-white shadow-xl overflow-hidden bg-zinc-100">
            <img referrerPolicy="no-referrer" src="https://picsum.photos/seed/vane/300/300" className="w-full h-full object-cover" alt="Profile" />
        </div>
        <div className="absolute bottom-1 right-1 bg-zinc-950 text-white w-8 h-8 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
            <ShieldCheck className="w-4 h-4" />
        </div>
    </div>

    <div className="text-center mb-10">
        <h2 className="text-3xl font-black font-headline tracking-tighter text-zinc-950 uppercase">Julian Vane</h2>
        <p className="text-zinc-400 font-bold text-xs uppercase tracking-widest mt-2">Prime Collector • New York, NY</p>
    </div>

    <div className="grid grid-cols-4 w-full gap-4 mb-10">
        {[
            { val: '1.2k', lab: 'Followers' },
            { val: '842', lab: 'Following' },
            { val: '1,248', lab: 'Items' },
            { val: '$342.5k', lab: 'Value' },
        ].map(stat => (
            <div key={stat.lab} className="text-center">
                <span className="block text-xl font-black font-headline tracking-tighter text-zinc-950">{stat.val}</span>
                <span className="block text-[9px] font-black text-zinc-400 uppercase tracking-widest mt-1">{stat.lab}</span>
            </div>
        ))}
    </div>

    <button className="w-full py-4 bg-zinc-950 text-white rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-zinc-800 transition-all shadow-xl mb-12">
        Edit Profile
    </button>

    <section className="w-full space-y-6 mb-12">
        <div className="flex justify-between items-center">
            <h3 className="font-headline font-black text-sm uppercase tracking-widest text-zinc-950">Recent Scans</h3>
            <button className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">View History</button>
        </div>
        <div className="flex gap-4">
            {[
                { time: '2m ago', img: 'https://picsum.photos/seed/scan1/100/100' },
                { time: '1h ago', img: 'https://picsum.photos/seed/scan2/100/100' },
                { time: '4h ago', img: 'https://picsum.photos/seed/scan3/100/100' },
            ].map((scan, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                    <div className="w-16 h-16 rounded-2xl bg-zinc-100 overflow-hidden shadow-sm border border-zinc-50">
                        <img referrerPolicy="no-referrer" src={scan.img} className="w-full h-full object-cover" alt="Scan" />
                    </div>
                    <span className="text-[9px] font-bold text-zinc-400">{scan.time}</span>
                </div>
            ))}
            <button className="w-16 h-16 rounded-2xl border-2 border-dashed border-zinc-200 flex flex-col items-center justify-center text-zinc-300 gap-1 hover:border-zinc-400 hover:text-zinc-500 transition-all">
                <Plus className="w-5 h-5" />
                <span className="text-[8px] font-black uppercase">New Scan</span>
            </button>
        </div>
    </section>

    <section className="w-full mb-12">
        <div className="bg-zinc-50 rounded-3xl p-8 flex items-center justify-between border border-zinc-100 shadow-sm relative overflow-hidden group hover:shadow-xl transition-all cursor-pointer">
            <div className="relative z-10 flex flex-col">
                <h3 className="text-xl font-black font-headline text-zinc-950 uppercase tracking-tighter">Digital Cabinet</h3>
                <p className="text-zinc-400 text-[10px] font-bold mt-1 leading-relaxed max-w-[160px]">Explore your high-fidelity 3D archive</p>
                <div className="mt-6 bg-zinc-950 text-white px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest w-fit flex items-center gap-2">
                    Enter Archive <TrendingUp className="w-3 h-3" />
                </div>
            </div>
            <div className="w-24 h-24 bg-zinc-200 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <Camera className="w-10 h-10 text-zinc-400" />
            </div>
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-zinc-200/20 rounded-full blur-3xl group-hover:bg-zinc-200/40 transition-all"></div>
        </div>
    </section>

    <section className="w-full space-y-8 mb-12">
        <div className="flex justify-between items-center">
            <h3 className="font-headline font-black text-sm uppercase tracking-widest text-zinc-950">Collection Gallery</h3>
            <div className="flex gap-4 text-zinc-300">
                <LayoutGrid className="w-5 h-5 cursor-pointer text-zinc-950" />
                <List className="w-5 h-5 cursor-pointer" />
            </div>
        </div>
        
        <div className="space-y-8">
            <div className="space-y-4">
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-lg bg-zinc-100 group">
                    <img referrerPolicy="no-referrer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQfyr-TM3XnV9m_80ktuEpTEzT7qusV3vbsoPu-cfcZOhgZJ5jyefWhLCvVqrkDag3fHOvVLpUsWEUKgZL3rT3vLbKjSO5-pISu5n5YTCCNCC7tS9NxuAlaGC3UjSekrSfcySJiCIEeGZILzul3eVh1V-0jreEh2i7UX-YdijqORGAexfNnodt5RlIZylH5aATbtKucGb_j48NQX3A-MMwP9ooLZ2JGkPNDJIK5Ta_-0xvHDtXYwSzXZgbD-OH0k7hGyve1iSTdUc" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Alpha Unit" />
                    <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-[9px] font-black tracking-widest text-zinc-950 uppercase shadow-lg">AUTHENTICATED</div>
                </div>
                <div>
                    <h4 className="text-xl font-black font-headline text-zinc-950 uppercase tracking-tighter">Alpha Unit X100</h4>
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-1">Series 01 • Prototype</p>
                </div>
            </div>

            <div className="space-y-4">
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-lg bg-zinc-950 group">
                    <img referrerPolicy="no-referrer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMHB1ph7u8XkIsSXv_Som6YQ8-U0SZzvZDtIFEpahMg3SuUiMpcbypxS4ps4wAam_vivBttji2hX_jUtKgcvK4x1-H-Shz_35faM44RQyd9XuwLXQw_c3oIPoNNP0Ui3fwVZLEHH8b_s9STJUGuDQOiQenczWyWj2vfCEdEACtH41O8vFpeFvSmcM-JNZK2Nmf-BHWMjHRvKSHXs-G2wRJCYPiWSwx3S1A6d_E42fT6OwT-Fn9xRCU25zaAZT8M3XHVj6-DwhF054" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale-[0.4]" alt="Prismatic Wyvern" />
                    <div className="absolute top-6 right-6 bg-zinc-950 text-white px-4 py-1.5 rounded-full text-[9px] font-black tracking-widest uppercase shadow-lg">RARE #04</div>
                </div>
                <div>
                    <h4 className="text-xl font-black font-headline text-zinc-950 uppercase tracking-tighter">Prismatic Wyvern #04</h4>
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-1">Legacy Digital Assets</p>
                </div>
            </div>
        </div>
    </section>

    <section className="w-full space-y-6 pt-12">
        <div className="flex justify-between items-center">
            <h3 className="font-headline font-black text-sm uppercase tracking-widest text-zinc-950">Wishlist</h3>
            <span className="text-[10px] font-bold text-zinc-400">12 Items</span>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-8 no-scrollbar">
            {[
                { name: 'Speedster Elite', price: '$4,200', img: 'https://picsum.photos/seed/shoe1/200/200' },
                { name: 'Auralis MKII', price: '$1,850', img: 'https://picsum.photos/seed/head/200/200' },
            ].map((item, i) => (
                <div key={i} className="flex-shrink-0 w-48 bg-white border border-zinc-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all group">
                    <div className="aspect-square bg-zinc-50 overflow-hidden p-6">
                        <img referrerPolicy="no-referrer" src={item.img} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" alt={item.name} />
                    </div>
                    <div className="p-4">
                        <h4 className="text-sm font-bold font-headline text-zinc-950 truncate uppercase tracking-tighter">{item.name}</h4>
                        <span className="text-[11px] font-bold text-zinc-400 mt-1 block">{item.price}</span>
                    </div>
                </div>
            ))}
        </div>
    </section>
  </motion.div>
);

// --- Main App ---

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenType>('feed');

  return (
    <div className="min-h-screen bg-background text-on-background selection:bg-zinc-200">
      <TopBar />
      
      <main className="relative">
        <AnimatePresence mode="wait">
          {activeScreen === 'feed' && <FeedScreen key="feed" />}
          {activeScreen === 'news' && <NewsScreen key="news" />}
          {activeScreen === 'search' && <SearchScreen key="search" />}
          {activeScreen === 'rewards' && <RewardsScreen key="rewards" />}
          {activeScreen === 'profile' && <ProfileScreen key="profile" />}
        </AnimatePresence>
      </main>

      <NavBar active={activeScreen} setActive={setActiveScreen} />
    </div>
  );
}
