
import React, { useState, useEffect, useRef } from 'react';
import { 
  RESTAURANT_INFO, 
  CHEFS_TASTING_MENU, 
  VEGETABLE_TASTING_MENU, 
  Icons 
} from './constants';
import { getConciergeResponse } from './geminiService';
import { ChatMessage } from './types';

// Components
const Navbar: React.FC = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
    <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <h1 className="text-2xl font-bold tracking-widest uppercase">The French Laundry</h1>
      </div>
      <div className="hidden md:flex items-center gap-8 text-xs font-medium uppercase tracking-[0.2em] text-stone-600">
        <a href="#about" className="hover:text-gold-accent transition-colors">About</a>
        <a href="#menu" className="hover:text-gold-accent transition-colors">Menus</a>
        <a href="#garden" className="hover:text-gold-accent transition-colors">Culinary Garden</a>
        <a 
          href={RESTAURANT_INFO.reservationUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="px-6 py-2 bg-stone-900 text-white hover:bg-gold-accent transition-all"
        >
          Reservations
        </a>
      </div>
    </div>
  </nav>
);

const Hero: React.FC = () => (
  <section className="relative h-screen w-full overflow-hidden flex items-center justify-center text-center px-6">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://picsum.photos/id/192/1920/1080" 
        alt="The French Laundry Exterior" 
        className="w-full h-full object-cover brightness-50"
      />
    </div>
    <div className="relative z-10 text-white max-w-3xl">
      <span className="text-sm uppercase tracking-[0.4em] mb-4 block">Yountville, California</span>
      <h2 className="text-5xl md:text-7xl mb-8 serif">Excellence in the Heart of Napa Valley</h2>
      <div className="w-16 h-[1px] bg-gold-accent mx-auto mb-8"></div>
      <p className="text-lg md:text-xl font-light leading-relaxed mb-10 text-stone-200">
        A historic landmark redefined through the vision of Chef Thomas Keller.
      </p>
      <a 
        href="#menu" 
        className="inline-flex items-center gap-2 text-sm uppercase tracking-widest border border-white/40 hover:border-gold-accent hover:text-gold-accent px-10 py-4 transition-all"
      >
        Explore Our Menus
        <Icons.ChevronRight />
      </a>
    </div>
  </section>
);

const MenuSection: React.FC = () => {
  const [activeMenu, setActiveMenu] = useState<'tasting' | 'vegetable'>('tasting');

  return (
    <section id="menu" className="py-24 bg-[#faf9f6]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl mb-6 serif">Daily Menus</h2>
        <p className="text-stone-500 mb-12 italic">We offer two unique nine-course tasting menus daily.</p>
        
        <div className="flex justify-center gap-8 mb-16">
          <button 
            onClick={() => setActiveMenu('tasting')}
            className={`text-xs uppercase tracking-widest pb-2 border-b-2 transition-all ${activeMenu === 'tasting' ? 'border-gold-accent text-stone-900' : 'border-transparent text-stone-400'}`}
          >
            Chef's Tasting Menu
          </button>
          <button 
            onClick={() => setActiveMenu('vegetable')}
            className={`text-xs uppercase tracking-widest pb-2 border-b-2 transition-all ${activeMenu === 'vegetable' ? 'border-gold-accent text-stone-900' : 'border-transparent text-stone-400'}`}
          >
            Tasting of Vegetables
          </button>
        </div>

        <div className="space-y-12">
          {(activeMenu === 'tasting' ? CHEFS_TASTING_MENU : VEGETABLE_TASTING_MENU).map((item, idx) => (
            <div key={idx} className="group cursor-default">
              <h3 className="text-xl mb-2 serif group-hover:text-gold-accent transition-colors">{item.name}</h3>
              <p className="text-stone-500 text-sm leading-relaxed max-w-lg mx-auto">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 pt-12 border-t border-stone-200">
          <p className="text-xs uppercase tracking-widest text-stone-400 mb-4">Wine & Spirits Program</p>
          <p className="text-stone-600 max-w-2xl mx-auto leading-relaxed">
            Our highly curated wine lists and spirits programs are designed to complement the nuances of our daily menus. 
            Private wine pairings are available upon request.
          </p>
        </div>
      </div>
    </section>
  );
};

const About: React.FC = () => (
  <section id="about" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
      <div className="relative">
        <img 
          src="https://picsum.photos/id/163/800/1000" 
          alt="Chef Thomas Keller" 
          className="w-full aspect-[4/5] object-cover rounded-sm shadow-xl"
        />
        <div className="absolute -bottom-8 -right-8 bg-stone-900 text-white p-8 hidden lg:block">
          <p className="serif italic text-2xl mb-2">"When you acknowledge, as you must, that there is no such thing as perfect, you can then pursue excellence."</p>
          <p className="text-xs uppercase tracking-widest text-gold-accent">— Thomas Keller</p>
        </div>
      </div>
      <div>
        <span className="text-xs uppercase tracking-[0.3em] text-gold-accent mb-4 block">Our Heritage</span>
        <h2 className="text-4xl md:text-5xl mb-8 serif">A Legacy of Excellence</h2>
        <p className="text-stone-600 leading-relaxed mb-6">
          The French Laundry is located in a historic 1900 building that once served as a steam laundry. 
          In 1994, Chef Thomas Keller purchased the restaurant and transformed it into what is now 
          recognized as one of the finest dining destinations in the world.
        </p>
        <p className="text-stone-600 leading-relaxed mb-8">
          The restaurant has maintained three Michelin stars since 2006, a testament to the kitchen's 
          unwavering commitment to refinement and culinary evolution.
        </p>
        <div className="grid grid-cols-2 gap-8 pt-8 border-t border-stone-100">
          <div>
            <h4 className="text-3xl serif mb-1">3</h4>
            <p className="text-[10px] uppercase tracking-widest text-stone-400">Michelin Stars</p>
          </div>
          <div>
            <h4 className="text-3xl serif mb-1">1994</h4>
            <p className="text-[10px] uppercase tracking-widest text-stone-400">Founded by Keller</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const GardenSection: React.FC = () => (
  <section id="garden" className="py-24 bg-stone-900 text-white">
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
      <div className="order-2 md:order-1">
        <span className="text-xs uppercase tracking-[0.3em] text-gold-accent mb-4 block">From the Land</span>
        <h2 className="text-4xl md:text-5xl mb-8 serif">The Culinary Garden</h2>
        <p className="text-stone-400 leading-relaxed mb-8">
          Located directly across the street from the restaurant, our three-acre Culinary Garden 
          provides an incredible bounty of seasonal vegetables, herbs, and flowers used across 
          the Thomas Keller Restaurant Group in Yountville.
        </p>
        <ul className="space-y-4">
          {['Sustainable Farming Practices', 'Seasonal Micro-climates', 'Direct Chef-to-Farmer Collaboration'].map((item, i) => (
            <li key={i} className="flex items-center gap-3 text-stone-300">
              <div className="w-1.5 h-1.5 rounded-full bg-gold-accent"></div>
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="order-1 md:order-2">
        <img 
          src="https://picsum.photos/id/10/800/600" 
          alt="Culinary Garden" 
          className="w-full h-[400px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
        />
      </div>
    </div>
  </section>
);

const Concierge: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Good evening. I am the Chef's Concierge. How may I assist your exploration of The French Laundry today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const response = await getConciergeResponse(userMsg, messages);
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[60]">
      {isOpen ? (
        <div className="bg-white w-[350px] md:w-[400px] h-[500px] shadow-2xl rounded-sm border border-stone-200 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="p-4 border-b bg-stone-50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Icons.Sparkles />
              <span className="text-xs font-semibold uppercase tracking-widest text-stone-700">Concierge</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-stone-400 hover:text-stone-900 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          </div>
          
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 text-sm leading-relaxed ${
                  msg.role === 'user' 
                  ? 'bg-stone-900 text-white rounded-l-lg rounded-tr-lg' 
                  : 'bg-stone-100 text-stone-800 rounded-r-lg rounded-tl-lg'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-stone-100 p-3 rounded-lg flex gap-1">
                  <div className="w-1 h-1 bg-stone-400 rounded-full animate-bounce"></div>
                  <div className="w-1 h-1 bg-stone-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1 h-1 bg-stone-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t bg-stone-50">
            <div className="relative">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Inquire about our menu or history..."
                className="w-full bg-white border border-stone-200 py-2 pl-4 pr-12 text-sm focus:outline-none focus:border-gold-accent transition-colors"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-stone-400 hover:text-gold-accent transition-colors"
              >
                <Icons.Send />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-stone-900 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:bg-gold-accent transition-all duration-300 group"
        >
          <div className="relative">
            <Icons.Sparkles />
            <span className="absolute -top-10 right-0 bg-stone-900 text-white text-[10px] py-1 px-3 uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              Inquire
            </span>
          </div>
        </button>
      )}
    </div>
  );
};

const Footer: React.FC = () => (
  <footer className="py-20 border-t border-stone-200">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
      <div className="space-y-6">
        <h4 className="text-xl serif italic">The French Laundry</h4>
        <div className="space-y-2 text-stone-500 text-sm">
          <p>{RESTAURANT_INFO.location}</p>
          <p>Yountville, CA 94599</p>
        </div>
        <div className="flex gap-6 items-center text-xs uppercase tracking-widest text-stone-400">
          <a href="#" className="hover:text-stone-900">Instagram</a>
          <a href="#" className="hover:text-stone-900">Facebook</a>
          <a href="#" className="hover:text-stone-900">LinkedIn</a>
        </div>
      </div>
      
      <div className="space-y-6">
        <h5 className="text-xs uppercase tracking-[0.2em] font-medium text-stone-400">Thomas Keller Restaurant Group</h5>
        <ul className="space-y-3 text-sm text-stone-600">
          <li><a href="#" className="hover:text-gold-accent">Per Se</a></li>
          <li><a href="#" className="hover:text-gold-accent">Ad Hoc + Addendum</a></li>
          <li><a href="#" className="hover:text-gold-accent">Bouchon Bistro</a></li>
          <li><a href="#" className="hover:text-gold-accent">Regiis Ova Caviar</a></li>
        </ul>
      </div>

      <div className="space-y-6">
        <h5 className="text-xs uppercase tracking-[0.2em] font-medium text-stone-400">Contact & Support</h5>
        <ul className="space-y-3 text-sm text-stone-600">
          <li><a href="#" className="hover:text-gold-accent">Careers</a></li>
          <li><a href="#" className="hover:text-gold-accent">Press Inquiries</a></li>
          <li><a href="#" className="hover:text-gold-accent">Gift Experiences</a></li>
          <li><a href="#" className="hover:text-gold-accent">Privacy Policy</a></li>
        </ul>
        <p className="text-[10px] text-stone-400 pt-4 uppercase tracking-[0.1em]">© 2024 The French Laundry. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <MenuSection />
      <GardenSection />
      
      {/* Featured Location Banner */}
      <section className="py-20 bg-[#faf9f6]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-stone-200 mb-8">
            <Icons.MapPin />
          </div>
          <h2 className="text-3xl serif mb-6">Experience Yountville</h2>
          <p className="text-stone-500 max-w-xl mx-auto mb-10 leading-relaxed">
            Our restaurant is situated in the heart of wine country. We invite you to explore the 
            beauty of Napa Valley before your dinner engagement.
          </p>
          <a 
            href={RESTAURANT_INFO.reservationUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block px-12 py-4 bg-stone-900 text-white text-xs uppercase tracking-[0.3em] hover:bg-gold-accent transition-all"
          >
            Check Availability
          </a>
        </div>
      </section>

      <Footer />
      <Concierge />
    </div>
  );
}
